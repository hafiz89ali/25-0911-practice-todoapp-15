function getHealth(req, res) {
  const data = {
    message: "Practice todoapp 15 success.",
  };
  return res.status(200).json(data);
}

function postHealth(req, res) {
  const body = req.body;
  const data = {
    message: "Prcatice todoapp 15 success.",
    data: body,
  };
  return res.status(200).json(data);
}

const healthController = {
  getHealth,
  postHealth,
};

export default healthController;
