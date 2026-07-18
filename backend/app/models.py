from pydantic import BaseModel

class CodeReviewResult(BaseModel):
    scores: dict
    suggestions: dict
    optimized: str

class TestResult(BaseModel):
    total: int
    passed: int
    failed: int
    failures: list

class UIUXResult(BaseModel):
    score: int
    issues: list
