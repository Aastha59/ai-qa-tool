# import os

# def review_code(project_path: str) -> dict:
#     """
#     Example: Calculate simple metrics based on .py files in the project.
#     """
#     num_files = 0
#     total_lines = 0
    
#     for root, dirs, files in os.walk(project_path):
#         for file in files:
#             if file.endswith(".py"):
#                 num_files += 1
#                 file_path = os.path.join(root, file)
#                 with open(file_path, "r", encoding="utf-8") as f:
#                     total_lines += len(f.readlines())
    
#     if num_files == 0:
#         readiness = 0
#         readability = 0
#     else:
#         # Simple heuristic example: readiness proportional to total lines and files
#         readiness = min(10, num_files / 2 + total_lines / 100)
#         readability = min(10, total_lines / 150)
    
#     suggestions = {}
#     if readability < 5:
#         suggestions["readability"] = "Add comments and follow PEP8 style guide."
#     if readiness < 5:
#         suggestions["readiness"] = "Increase test coverage and code completeness."

#     return {
#         "scores": {
#             "readiness": round(readiness, 1),
#             "readability": round(readability, 1),
#         },
#         "suggestions": suggestions,
#         "optimized": "# Further AI-based suggestions can go here"
#     }







import os
import re

def review_code(project_path: str) -> dict:
    """
    Enhanced code review metrics and AI-style suggestions.
    """
    num_py_files = 0
    total_lines = 0
    total_comment_lines = 0
    total_function_count = 0
    total_function_length = 0
    global_vars_found = 0
    duplicate_lines_count = 0
    cyclomatic_complexity_total = 0
    todo_comments = 0
    magic_numbers_count = 0
    long_lines_count = 0
    nested_levels_excess = 0
    test_files_found = False
    
    duplicated_lines = set()
    
    func_pattern = re.compile(r'^\s*def\s+')
    comment_pattern = re.compile(r'^\s*#')
    global_pattern = re.compile(r'^\s*global\s+')
    todo_pattern = re.compile(r'.*TODO.*', re.IGNORECASE)
    magic_number_pattern = re.compile(r'[^a-zA-Z](\d+\.?\d*)[^a-zA-Z]')
    nesting_pattern = re.compile(r'^(\s+)\S+')
    
    def compute_cyclomatic_complexity(lines):
        # very simplified cyclomatic complexity estimator
        cc = 1
        decisions = [' if ', ' elif ', ' for ', ' while ', ' except ', ' and ', ' or ', ' case ']
        for line in lines:
            if any(decision in line for decision in decisions):
                cc += 1
        return cc

    for root, dirs, files in os.walk(project_path):
        for file in files:
            if file.endswith(".py"):
                if 'test' in file.lower():
                    test_files_found = True
                
                file_path = os.path.join(root, file)
                num_py_files += 1
                
                with open(file_path, "r", encoding="utf-8") as f:
                    lines = f.readlines()
                
                total_lines += len(lines)
                
                # Detect duplicated lines per file
                lines_set = set()
                for line in lines:
                    stripped = line.strip()
                    if stripped in lines_set and stripped != '':
                        duplicated_lines.add(stripped)
                    else:
                        lines_set.add(stripped)
                
                duplicate_lines_count = len(duplicated_lines)
                
                # Count comment lines and TODO notes
                total_comment_lines += sum(1 for line in lines if comment_pattern.match(line))
                todo_comments += sum(1 for line in lines if todo_pattern.search(line))
                
                # Count magic numbers | heuristic: numbers appearing in code other than 0 or 1
                magic_numbers_count += sum(
                    1 for line in lines if any(n not in ['0', '1'] for n in magic_number_pattern.findall(line))
                )
                
                # Count long lines (> 80 chars)
                long_lines_count += sum(1 for line in lines if len(line.rstrip('\n')) > 80)
                
                # Calculate cyclomatic complexity per file
                cyclomatic_complexity_total += compute_cyclomatic_complexity(lines)
                
                # Count functions and their lengths
                current_func_length = 0
                inside_function = False
                for line in lines:
                    if func_pattern.match(line):
                        if inside_function:
                            total_function_length += current_func_length
                        total_function_count += 1
                        current_func_length = 1
                        inside_function = True
                    elif inside_function:
                        current_func_length += 1
                if inside_function:
                    total_function_length += current_func_length
                
                # Count global variable usage
                global_vars_found += sum(1 for line in lines if global_pattern.match(line))
                
                # Count excess nesting (indent levels > 3)
                for line in lines:
                    match = nesting_pattern.match(line)
                    if match:
                        indent = len(match.group(1))
                        if indent > 12:  # assuming 4 spaces per indent level, >3 levels
                            nested_levels_excess += 1
    
    avg_function_length = (total_function_length / total_function_count) if total_function_count else 0
    comment_density = (total_comment_lines / total_lines) * 100 if total_lines else 0
    avg_cyclomatic_complexity = (cyclomatic_complexity_total / total_function_count) if total_function_count else 0
    
    # Scoring heuristics (scale 0-10)
    readiness_score = min(10, num_py_files / 2 + total_lines / 150)
    readability_score = min(10, comment_density / 10 + (10 - avg_function_length / 10))
    complexity_score = max(0, 10 - avg_function_length / 5 - duplicate_lines_count / 10 - global_vars_found - nested_levels_excess / 10)
    maintainability_score = max(0, 10 - todo_comments / 5 - magic_numbers_count / 5 - long_lines_count / 10)
    test_coverage_score = 10 if test_files_found else 0  # simple binary evaluation
    cyclomatic_score = max(0, 10 - avg_cyclomatic_complexity / 2)
    
    suggestions = {}
    if readability_score < 5:
        suggestions["readability"] = "Increase comments and break large functions into smaller ones."
    if readiness_score < 5:
        suggestions["readiness"] = "Add more source code files and increase code completeness."
    if complexity_score < 5:
        suggestions["complexity"] = "Reduce function length, avoid duplicated code, nested blocks, globals."
    if maintainability_score < 5:
        suggestions["maintainability"] = "Address TODOs, magic numbers and long lines for better maintainability."
    if test_coverage_score == 0:
        suggestions["testing"] = "No test files detected; add tests to improve code robustness."
    if duplicate_lines_count > 0:
        suggestions["duplication"] = f"Found {duplicate_lines_count} duplicated lines; consider refactoring."
    if global_vars_found > 0:
        suggestions["globals"] = "Avoid using global variables for better code maintainability."
    if cyclomatic_score < 5:
        suggestions["cyclomatic_complexity"] = "Reduce cyclomatic complexity by simplifying decision paths."

    optimized_code = "# Optimized code suggestions based on review"

    return {
        "scores": {
            "readiness": round(readiness_score, 1),
            "readability": round(readability_score, 1),
            "complexity": round(complexity_score, 1),
            "maintainability": round(maintainability_score, 1),
            "test_coverage": test_coverage_score,
            "cyclomatic_complexity": round(cyclomatic_score, 1),
        },
        "suggestions": suggestions,
        "optimized": optimized_code
    }
