# Financial Forecasting Analysis

This notebook demonstrates advanced time series forecasting techniques using Prophet, ARIMA, and SARIMAX models.

## Setup
```python
import pandas as pd
import numpy as np
from fbprophet import Prophet
from statsmodels.tsa.arima.model import ARIMA
# Additional imports...
```

## Data Loading and Preprocessing
```python
# Load shipment data
df = pd.read_csv('sample-shipment-data.csv')
df['date'] = pd.to_datetime(df['date'])
```

## Model Implementation
See full implementation in the attached notebook.

