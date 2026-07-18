import os

def compare_uiux(project_path: str) -> dict:
    ui_files = []
    for root, dirs, files in os.walk(project_path):
        for file in files:
            if file.endswith((".html", ".css", ".jsx", ".tsx")):
                ui_files.append(file)

    if len(ui_files) == 0:
        score = 0
        issues = ["No UI files detected."]
    else:
        score = min(10, len(ui_files) / 5)
        issues = []
        if score < 5:
            issues.append("Limited UI files detected. Consider improving UI components.")
        # Add more checks here for alignment, accessibility, etc.

    return {
        "score": round(score, 1),
        "issues": issues
    }
