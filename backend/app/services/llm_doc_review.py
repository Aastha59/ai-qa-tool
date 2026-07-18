# import os
# import re
# import openai

# openai.api_key = os.getenv("GROQ_API_KEY")

# def extract_features(doc_path):
#     features = []
#     with open(doc_path, encoding="utf-8") as f:
#         lines = f.readlines()
#     for line in lines:
#         if (re.match(r"^\d+\.", line) or
#             line.lower().startswith("scenario") or
#             re.match(r"^[-*]\s", line) or
#             any(k in line.lower() for k in ["feature", "requirement", "should", "user"])):
#             features.append(line.strip())
#     return list(set(features))

# def extract_code_entities(code_path):
#     entities = []
#     for root, dirs, files in os.walk(code_path):
#         for file in files:
#             if file.endswith(".py"):
#                 try:
#                     with open(os.path.join(root, file), encoding="utf-8") as f:
#                         code = f.read()
#                     entities += re.findall(r"def (\w+)\(", code)
#                     entities += re.findall(r"class (\w+)", code)
#                 except Exception:
#                     pass
#     return ", ".join(set(entities))

# def llm_doc_review(doc_path, code_path):
#     features = extract_features(doc_path)
#     code_summary = extract_code_entities(code_path)

#     prompt = f"""
# You are a software engineer reviewing code coverage with respect to documentation.

# Documentation features:
# {chr(10).join(features)}

# Extracted code features:
# {code_summary}

# For each documentation feature, categorize as Implemented, Missing or Unclear.

# Provide brief coverage summary and improvement tips. Estimate coverage %.

# Respond concisely.
# """

#     # response = openai.ChatCompletion.create(
#     #     model="gpt-4",
#     #     messages=[{"role": "user", "content": prompt}],
#     #     temperature=0.3,
#     # )
#     # report = response.choices[0].message['content']

#     client = openai.OpenAI(api_key=os.getenv("GROQ_API_KEY"))
#     response = client.chat.completions.create(
#         model="gpt-3.5-turbo",
#         messages=[{"role": "user", "content": prompt}],
#         temperature=0.4,
#     )
#     report = response.choices.message.content


#     return {
#         "report": report,
#         "documentation_features": features,
#         "code_summary": code_summary,
#     }









# import os
# import re
# import requests

# # HF_API_URL = "https://api-inference.huggingface.co/models/gpt2"
# HF_API_URL = "https://api-inference.huggingface.co/models/google/gemma-2-2b-it"
# HF_API_TOKEN = os.getenv("HF_API_TOKEN")

# def extract_features(doc_path):
#     features = []
#     with open(doc_path, "r") as f:
#         lines = f.readlines()
#     for line in lines:
#         if (re.match(r"^\d+\.", line) or
#             line.lower().startswith("scenario") or
#             re.match(r"^[-*]\s", line) or
#             any(k in line.lower() for k in ["feature", "requirement", "request", "user"])):
#             features.append(line.strip())
#     return list(set(features))

# def extract_code_summary(code_path):
#     entities = []
#     for root, dirs, files in os.walk(code_path):
#         for file in files:
#             if file.endswith(".py"):
#                 try:
#                     with open(os.path.join(root, file), "r") as f:
#                         code = f.read()
#                     entities += re.findall(r"def (\w+)\(", code)
#                     entities += re.findall(r"class (\w+)", code)
#                 except Exception:
#                     pass
#     return ", ".join(set(entities))

# def llm_completion(prompt):
#     headers = {"Authorization": f"Bearer {HF_API_TOKEN}"}
#     payload = {"inputs": prompt, "parameters": {"max_new_tokens": 512}}

#     response = requests.post(HF_API_URL, headers=headers, json=payload)
#     response.raise_for_status()
#     data = response.json()
#     if isinstance(data, list):
#         return data[0].get("generated_text", "")
#     return data.get("generated_text", "")

# def llm_doc_review(doc_path, code_path):
#     features = extract_features(doc_path)
#     code_summary = extract_code_summary(code_path)

#     prompt = f"""
# You are a software engineer reviewing code coverage with respect to documentation.

# Documentation features:
# {chr(10).join(features)}

# Extracted code elements:
# {code_summary}

# For each documentation feature, categorize as Implemented, Missing or Unclear.

# Provide a brief coverage summary, recommendations, and estimate overall coverage %. Keep it concise.
# """

#     result = llm_completion(prompt)
#     return {
#         "report": result,
#         "features": features,
#         "code_summary": code_summary,
#     }









# import os
# import re
# from openai import OpenAI

# # Initialize client once (preferably globally or inside function)
# client = OpenAI(
#     base_url="https://router.huggingface.co/v1",
#     api_key=os.getenv("HF_API_TOKEN"),
# )

# def extract_features(doc_path):
#     features = []
#     with open(doc_path, "r") as f:
#         lines = f.readlines()
#     for line in lines:
#         if (re.match(r"^\d+\.", line) or
#             line.lower().startswith("scenario") or
#             re.match(r"^[-*]\s", line) or
#             any(k in line.lower() for k in ["feature", "requirement", "request", "user"])):
#             features.append(line.strip())
#     return list(set(features))


# def extract_code_summary(code_path):
#     entities = []
#     for root, dirs, files in os.walk(code_path):
#         for file in files:
#             if file.endswith(".py"):
#                 try:
#                     with open(os.path.join(root, file), "r") as f:
#                         code = f.read()
#                     entities += re.findall(r"def (\w+)\(", code)
#                     entities += re.findall(r"class (\w+)", code)
#                 except Exception:
#                     pass
#     return ", ".join(set(entities))


# def llm_completion(prompt):
#     response = client.chat.completions.create(
#         model="openai/gpt-oss-20b:together",  # or any available HF hosted model
#         messages=[{"role": "user", "content": prompt}],
#         temperature=0.4,
#         max_tokens=512,
#     )
#     # Extract generated text
#     return response.choices[0].message.content


# def llm_doc_review(doc_path, code_path):
#     features = extract_features(doc_path)
#     code_summary = extract_code_summary(code_path)

#     prompt = f"""
# You are a software engineer reviewing code coverage with respect to documentation.

# Documentation features:
# {chr(10).join(features)}

# Extracted code elements:
# {code_summary}

# For each documentation feature, categorize as Implemented, Missing or Unclear.

# Provide a brief coverage summary, recommendations, and estimate overall coverage %. Keep it concise.
# """

#     result = llm_completion(prompt)
#     return {
#         "report": result,
#         "features": features,
#         "code_summary": code_summary,
#     }









import os
import re
from openai import OpenAI

client = OpenAI(
    base_url="https://router.huggingface.co/v1",
    api_key=os.getenv("HF_API_TOKEN"),
)

def extract_features(doc_path):
    features = []
    with open(doc_path, "r") as f:
        lines = f.readlines()
    for line in lines:
        if (re.match(r"^\d+\.", line) or
            line.lower().startswith("scenario") or
            re.match(r"^[-*]\s", line) or
            any(k in line.lower() for k in ["feature", "requirement", "request", "user"])):
            features.append(line.strip())
    return list(set(features))

def extract_code_summary(code_path):
    entities = []
    for root, dirs, files in os.walk(code_path):
        for file in files:
            if file.endswith(".py"):
                try:
                    with open(os.path.join(root, file), "r") as f:
                        code = f.read()
                    entities += re.findall(r"def (\w+)\(", code)
                    entities += re.findall(r"class (\w+)", code)
                except Exception:
                    pass
    return ", ".join(set(entities))

def llm_completion(prompt):
    response = client.chat.completions.create(
        model="openai/gpt-oss-20b:together",
        messages=[{"role": "user", "content": prompt}],
        temperature=0.4,
        max_tokens=1024,
    )
    return response.choices[0].message.content

def llm_doc_review(doc_path, code_path):
    features = extract_features(doc_path)
    code_summary = extract_code_summary(code_path)

    prompt = f"""
You are a software engineer reviewing code coverage with respect to documentation.

Documentation features:
{chr(10).join(features)}

Extracted code elements:
{code_summary}

For EACH documentation feature, output a single line in the format: <feature>: Implemented, <feature>: Missing, or <feature>: Unclear. 
Do NOT include any explanation, summary, or extra info. Only output lines matching that exact format.
"""
    result = llm_completion(prompt)
    return {
        "report": result,
        "features": features,
        "code_summary": code_summary,
    }
