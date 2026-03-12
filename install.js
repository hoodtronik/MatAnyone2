module.exports = {
  run: [
    {
      method: "shell.run",
      params: {
        message: [
          "git clone https://github.com/pq-yang/MatAnyone2 app",
        ]
      }
    },
    {
      method: "fs.copy",
      params: {
        src: "app.py",
        dest: "app/hugging_face/app.py"
      }
    },
    // Install the matanyone2 package (pip install -e .) and the hugging_face requirements
    {
      method: "shell.run",
      params: {
        venv: "env",
        path: "app",
        message: [
          "uv pip install -e .",
          "uv pip install -r hugging_face/requirements.txt"
        ]
      }
    },
    // Install torch
    {
      method: "script.start",
      params: {
        uri: "torch.js",
        params: {
          venv: "env",
          path: "app",
        }
      }
    },
  ]
}
