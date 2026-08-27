"""
ai_engine/datasets/loader.py

Loads training data from JSON/JSONL and yields verified Hugging Face Datasets.
"""

import json
from pathlib import Path
from typing import Union, List, Dict
from datasets import Dataset

from ai_engine.datasets.schema import CanonicalTrainingRecord
from ai_engine.datasets.validator import DatasetValidator
from ai_engine.datasets.formatter import DatasetFormatter

class DatasetLoader:
    
    @staticmethod
    def load_json(filepath: Union[str, Path]) -> Dataset:
        """Loads a JSON file, validates it, formats it, and returns an HF Dataset."""
        with open(filepath, 'r', encoding='utf-8') as f:
            data = json.load(f)
            
        # Validate strictly
        valid_records = DatasetValidator.validate_batch(data)
        
        # Format for Hugging Face
        formatted = [DatasetFormatter.to_chat_format(rec) for rec in valid_records]
        
        # Keep original structure as well for reference
        original_dict = {
            "instruction": [r.instruction for r in valid_records],
            "input": [r.input for r in valid_records],
            "output": [r.output for r in valid_records],
            "source_ids": [r.source_ids for r in valid_records],
            "messages": [f["messages"] for f in formatted]
        }
        
        return Dataset.from_dict(original_dict)
        
    @staticmethod
    def load_jsonl(filepath: Union[str, Path]) -> Dataset:
        """Loads a JSONL file, validates it, formats it, and returns an HF Dataset."""
        raw_data = []
        with open(filepath, 'r', encoding='utf-8') as f:
            for line in f:
                if line.strip():
                    raw_data.append(json.loads(line))
                    
        valid_records = DatasetValidator.validate_batch(raw_data)
        formatted = [DatasetFormatter.to_chat_format(rec) for rec in valid_records]
        
        original_dict = {
            "instruction": [r.instruction for r in valid_records],
            "input": [r.input for r in valid_records],
            "output": [r.output for r in valid_records],
            "source_ids": [r.source_ids for r in valid_records],
            "messages": [f["messages"] for f in formatted]
        }
        
        return Dataset.from_dict(original_dict)
