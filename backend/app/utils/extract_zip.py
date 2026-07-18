import zipfile
import tempfile
import os

async def extract_project(uploaded_file):
    contents = await uploaded_file.read()
    temp_dir = tempfile.mkdtemp()
    zip_path = os.path.join(temp_dir, uploaded_file.filename)
    with open(zip_path, "wb") as f:
        f.write(contents)
    with zipfile.ZipFile(zip_path, 'r') as zip_ref:
        zip_ref.extractall(temp_dir)
    return temp_dir
