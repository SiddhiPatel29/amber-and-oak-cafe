// Turns any error inside a route into a clean JSON answer.
//   ValidationError (the visitor sent something wrong) -> 400 with a readable message
//   anything else (database down, a bug in our code)   -> 500 with a GENERIC message;
//   the real reason is written to the server log only, so internal details (database address, stack traces) never reach the browser.

function describe(problem) {
  // e.g. someone sent an object where text was expected
  if (problem.name === 'CastError') return `Invalid ${problem.path}.`
  return problem.message
}

function sendError(res, error, where = 'handling a request') {
  if (error.name === 'ValidationError') {
    const message = Object.values(error.errors).map(describe).join(' ')
    return res.status(400).json({ error: message })
  }

  console.error(`Error while ${where}:`, error)
  return res
    .status(500)
    .json({ error: 'Something went wrong on our side. Please try again later.' })
}

module.exports = sendError