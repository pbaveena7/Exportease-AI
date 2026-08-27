"""
ai_engine/datasets/statistics.py

Computes statistics on the validated datasets.
"""

from typing import Dict, Any
from datasets import Dataset

class DatasetStatistics:
    
    @staticmethod
    def compute_stats(dataset: Dataset) -> Dict[str, Any]:
        """Computes basic statistics on the Hugging Face Dataset."""
        total_records = len(dataset)
        avg_input_len = sum(len(x.split()) for x in dataset["input"]) / total_records if total_records else 0
        avg_output_len = sum(len(x.split()) for x in dataset["output"]) / total_records if total_records else 0
        
        return {
            "total_records": total_records,
            "average_input_words": round(avg_input_len, 1),
            "average_output_words": round(avg_output_len, 1)
        }
