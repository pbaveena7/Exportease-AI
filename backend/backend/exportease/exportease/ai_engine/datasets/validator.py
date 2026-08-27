"""
ai_engine/datasets/validator.py

Validates raw dataset dictionaries against the canonical schema.
"""

from typing import Dict, Any, List
from pydantic import ValidationError
from ai_engine.datasets.schema import CanonicalTrainingRecord

class DatasetValidator:
    """
    Validates dataset records. 
    Strictly enforces that incompatible records raise errors rather than silently modifying them.
    """
    
    @staticmethod
    def validate_record(raw_record: Dict[str, Any]) -> CanonicalTrainingRecord:
        """
        Validates a single record. Raises ValidationError if invalid.
        """
        return CanonicalTrainingRecord.model_validate(raw_record)
        
    @staticmethod
    def validate_batch(raw_records: List[Dict[str, Any]]) -> List[CanonicalTrainingRecord]:
        """
        Validates a batch of records.
        """
        validated = []
        for i, rec in enumerate(raw_records):
            try:
                validated.append(DatasetValidator.validate_record(rec))
            except ValidationError as e:
                raise ValueError(f"Invalid record at index {i}: {e}")
        return validated
