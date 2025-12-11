from datetime import date, datetime
from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field

# --- Anomaly Alert Model (from gold_insights) ---
class AnomalyAlert(BaseModel):
    """Schema for a detected cost spike anomaly."""
    usage_date: date
    resource_id: str
    service_name: str
    instance_type: str
    region: str
    cost: float = Field(..., description="Daily cost on the anomaly date.")
    tags: Optional[Dict[str, str]]
    rolling_q1: float
    rolling_q3: float
    iqr: float
    upper_fence: float
    is_spike: bool
    avg_cpu_pct: float
    avg_mem_pct: float
    version: Optional[str] = None
    commit_message: Optional[str] = None
    deployed_by: Optional[str] = None
    ai_diagnosis: str = Field(..., description="Diagnosis from the rule-based engine.")

# --- Recommendation Model (from gold_recommendations) ---
class RightSizeRecommendation(BaseModel):
    """Schema for a resource right-sizing recommendation."""
    resource_id: str
    service_name: str
    instance_type: str
    region: str
    days_observed: int
    avg_cpu_pct: float
    median_cpu_pct: float
    frac_days_below_threshold: float
    raw_recommendation: str
    reason: str
    current_daily_cost: float
    projected_daily_savings: float
    recommended_type: Optional[str] = None
    projected_monthly_savings: float

# --- Action Plan Model (from gold_action_plans) ---
class ActionPlan(BaseModel):
    """Schema for an LLM-generated action plan."""
    resource_id: str
    service_name: str
    usage_date: Optional[date]
    anomaly_type: str = Field(..., description="spike, zombie, or rightsize")
    raw_ai_output: str = Field(..., description="JSON string output from Gemini.")
    created_at: str

# --- ROI Model (from platinum_roi) ---
class FinOpsROI(BaseModel):
    """Schema for the calculated Return on Investment."""
    Category: str
    Monthly_Savings: float
    Impact: str