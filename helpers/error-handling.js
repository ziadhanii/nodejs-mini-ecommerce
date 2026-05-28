export const handleRouteError = (error, res) => {
  console.log("Error Happen", error)


  return res.status(500).json({
    success: false,
    message: error.message,
  })
}
