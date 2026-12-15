# Nodecode

[Nodecode](https://nodecode.ai) is an open-source (MIT) AI agent for the
terminal that can work in a <abbr>DVC project</abbr>. It reads `dvc.yaml` and
`dvc.lock` through its file tools, runs `dvc` commands in its shell, and keeps
what it defines between sessions.

## Setup

Install DVC in your project as usual:

```bash
$ pip install dvc
```

Install Nodecode on Linux (x86_64):

```bash
$ curl -fsSL https://nodecode.ai/install.sh | sh
```

Open a new shell and run `nodecode` from the repository root. On the first
launch the setup wizard asks for a model provider - pick one and paste its API
key, or sign in to a nodecode.ai account with `nodecode login`.

## Use it with DVC

Ask about the project in plain language, for example:

- "Which stages in `dvc.yaml` are out of date?"
- "Run `dvc repro` and summarize what changed in `dvc.lock`."

Nodecode runs `dvc status`, `dvc dag` or `dvc repro` in its shell and reads the
output back, so the answer is grounded in the actual state of the repository
and its data.

## Nodecode Cyber v1 API

[Nodecode Cyber v1](https://nodecode.ai/docs/cyber) is also an OpenAI-compatible
API, so any stage script in a pipeline that calls an LLM can point the OpenAI
client at it:

```python
from openai import OpenAI

client = OpenAI(
    base_url="https://api.nodecode.ai/v1",
    api_key="sk-nc-...",  # get a key at https://nodecode.ai/account/keys
)
reply = client.chat.completions.create(
    model="nodecode-cyber-v1",
    messages=[{"role": "user", "content": "Summarize the metrics.json file."}],
)
```
