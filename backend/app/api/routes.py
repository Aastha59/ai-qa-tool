from fastapi import APIRouter, UploadFile, File
from fastapi.responses import JSONResponse
from app.services.code_review import review_code
from app.services.auto_test import run_auto_tests
from app.services.uiux_compare import compare_uiux
from app.utils.extract_zip import extract_project
from app.services.llm_doc_review import llm_doc_review, llm_completion, extract_code_summary, extract_features

import os

router = APIRouter()

@router.post("/upload")
async def upload_project(
    file: UploadFile = File(...),
    doc_file: UploadFile = File(...)
):
    # Save and extract the project zip
    path = await extract_project(file)
    # Save the documentation file to a temp path
    doc_temp_path = f"/tmp/{doc_file.filename}"
    with open(doc_temp_path, "wb") as f:
        f.write(await doc_file.read())
    # Pass both project path and doc path to service functions
    review = review_code(path)
    tests = run_auto_tests(path, doc_temp_path)
    uiux = compare_uiux(path)
    return JSONResponse({
        "code_review": review,
        "test_results": tests,
        "uiux": uiux
    })







# from fastapi import APIRouter, UploadFile, File
# from fastapi.responses import JSONResponse
# from app.services import code_review, auto_test, uiux_compare, llm_doc_review
# from app.utils.extract_zip import extract_project
# from app.services.auto_test import run_tests
# from app.services.llm_doc_review import llm_doc_review
# from app.services.code_review import review_code
# from app.services.llm_doc_review import extract_features, extract_code_summary, llm_completion, llm_doc_review
# from app.services.uiux_compare import compare_uiux

# import os

# router = APIRouter()

# @router.post("/upload")
# async def upload_project(
#     file: UploadFile = File(...),
#     doc_file: UploadFile = File(...),
# ):
#     # Save and extract project zip
#     project_path = await extract_project(file)

#     # Save doc file
#     doc_path = f"/tmp/{doc_file.filename}"
#     with open(doc_path, "wb") as f:
#         f.write(await doc_file.read())

#     # Run analyses
#     review = code_review.review_code(project_path)
#     tests = auto_test.run_tests(project_path)  # Updated naming for clarity
#     uiux = uiux_compare.compare_uiux(project_path)
#     llm_review = llm_doc_review(doc_path, project_path)

#     return JSONResponse({
#         "code_review": review,
#         "test_results": tests,
#         "uiux": uiux,
#         "llm_doc_review": llm_review,
#     })









# from fastapi import UploadFile
# import os
# from app.services.llm_doc_review import llm_completion
# from app.services.auto_test import run_tests

# from fastapi import APIRouter, UploadFile, File
# from fastapi.responses import JSONResponse
# from app.services import code_review, auto_test, uiux_compare, llm_doc_review
# from app.utils.extract_zip import extract_project
# from app.services.auto_test import run_tests, generate_test_failure_suggestions
# from app.services.llm_doc_review import llm_doc_review
# from app.services.code_review import review_code
# from app.services.llm_doc_review import extract_features, extract_code_summary, llm_completion, llm_doc_review
# from app.services.uiux_compare import compare_uiux
# from fastapi import APIRouter

# router = APIRouter()

# @router.post("/upload")
# async def upload_project(
#     file: UploadFile = File(...),
#     doc_file: UploadFile = File(...),
# ):
#     project_path = await extract_project(file)

#     # Save doc file
#     doc_path = f"/tmp/{doc_file.filename}"
#     with open(doc_path, "wb") as f:
#         f.write(await doc_file.read())

#     # Generate test code from documentation
#     with open(doc_path, "r") as f:
#         doc_text = f.read()
#     prompt = f"Generate pytest unit tests (at least 20) for the following project requirements:\n\n{doc_text}\n\nWrite Python test functions. Write each test function clearly and separately."
#     generated_test_code = llm_completion(prompt)  # Calls your LLM function to generate code

#     # Save generated tests inside project folder
#     generated_test_path = os.path.join(project_path, "test_generated.py")
#     print("Generated test code:", generated_test_code)
#     with open(generated_test_path, "w") as f:
#         f.write(generated_test_code)

#     # Run all tests including generated ones
#     tests = run_tests(project_path)

#     review = code_review.review_code(project_path)
#     uiux = uiux_compare.compare_uiux(project_path)
#     llm_review = llm_doc_review(doc_path, project_path)

#     return JSONResponse({
#         "code_review": review,
#         "test_results": tests,
#         "uiux": uiux,
#         "llm_doc_review": llm_review,
#     })








# from fastapi import APIRouter, UploadFile, File
# from fastapi.responses import JSONResponse
# from app.services import code_review, auto_test, uiux_compare, llm_doc_review
# from app.utils.extract_zip import extract_project
# from app.services.auto_test import run_tests, generate_test_failure_suggestions
# from app.services.llm_doc_review import llm_doc_review, llm_completion
# from app.services.code_review import review_code
# from app.services.llm_doc_review import extract_features, extract_code_summary
# from app.services.uiux_compare import compare_uiux
# import os

# router = APIRouter()

# @router.post("/upload")
# async def upload_project(
#     file: UploadFile = File(...),
#     doc_file: UploadFile = File(...)
# ):
#     project_path = await extract_project(file)

#     # Save doc file
#     doc_path = f"/tmp/{doc_file.filename}"
#     with open(doc_path, "wb") as f:
#         f.write(await doc_file.read())

#     # Generate test code from documentation -- ask for at least 20 tests
#     with open(doc_path, "r") as f:
#         doc_text = f.read()
#     prompt = f"Generate pytest unit tests (at least 20) for the following project requirements:\n\n{doc_text}\n\nWrite Python test functions. Each function should start as 'def test_' and cover a unique feature or scenario from the documentation."
#     generated_test_code = llm_completion(prompt)

#     # Save generated tests inside project folder
#     generated_test_path = os.path.join(project_path, "test_generated.py")
#     print("Generated test code:\n", generated_test_code)
#     with open(generated_test_path, "w") as f:
#         f.write(generated_test_code)

#     # Run all tests including generated ones
#     tests = run_tests(project_path)

#     review = code_review.review_code(project_path)
#     uiux = uiux_compare.compare_uiux(project_path)
#     llm_review = llm_doc_review(doc_path, project_path)

#     return JSONResponse({
#         "code_review": review,
#         "test_results": tests,
#         "uiux": uiux,
#         "llm_doc_review": llm_review,
#     })
