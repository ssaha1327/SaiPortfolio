# Additional projects data for Saikat Saha's portfolio
import uuid

additional_projects = [
    # Data Projects
    {
        "id": str(uuid.uuid4()),
        "title": "Financial Transactions Analysis with Apache Spark",
        "subtitle": "Identified high-spending customers and detected fraudulent transaction patterns",
        "category": "analytics", 
        "featured": True,
        "flagship": True,
        "thumbnail_image": "https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzfGVufDB8fHx8MTc1ODgzMDg5MHww&ixlib=rb-4.1.0&q=85",
        "hero_image": "https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzfGVufDB8fHx8MTc1ODgzMDg5MHww&ixlib=rb-4.1.0&q=85",
        "problem": "Large-scale financial transactions data needed scalable processing, fraud detection, and customer segmentation analysis to derive actionable business insights.",
        "approach": "Processed CSV files and synthetic datasets with Spark DataFrames using defined schema. Applied data cleaning, transformation, and feature engineering. Conducted exploratory analysis using SQL queries to analyze spending patterns and detect fraudulent transactions.",
        "tools": ["PySpark", "Spark SQL", "Python", "Apache Spark", "CSV files", "DataFrames"],
        "outcome": "Successfully identified high-spending customers and categories driving the most revenue. Detected potential fraudulent transactions for investigation. Highlighted monthly trends to support business decision-making.",
        "what_learned": "Advanced big data processing techniques using Apache Spark and the importance of scalable data pipelines for real-time financial analytics.",
        "tags": ["spark", "pyspark", "bigdata", "fraud-detection", "financial-analysis", "sql"],
        "seo_keywords": ["Apache Spark", "PySpark", "big data analytics", "fraud detection", "financial transactions"],
        "artifacts": [
            {"name": "Spark Analysis Notebook", "type": "notebook", "url": "/downloads/spark-transactions-analysis.ipynb", "description": "Complete PySpark analysis with data processing pipeline"},
            {"name": "Sample Transaction Data", "type": "dataset", "url": "/downloads/sample-transactions.csv", "description": "Synthetic transaction dataset for reproduction"},
            {"name": "Fraud Detection Results", "type": "screenshot", "url": "/images/fraud-detection-charts.png", "description": "Fraud pattern analysis visualizations"}
        ],
        "github_link": "https://github.com/ssaha1327/Financial-Transactions-Analysis-with-Apache-and-PY-Spark"
    },
    {
        "id": str(uuid.uuid4()),
        "title": "Data Quality Framework with Informatica IDQ",
        "subtitle": "Reduced data errors and improved efficiency through automated data quality workflows",
        "category": "data-engineering",
        "featured": False,
        "thumbnail_image": "https://images.pexels.com/photos/13810898/pexels-photo-13810898.jpeg",
        "hero_image": "https://images.pexels.com/photos/13810898/pexels-photo-13810898.jpeg",
        "problem": "Poor data consistency and quality issues were harming downstream analytics and decision-making processes, requiring standardization and validation frameworks.",
        "approach": "Implemented comprehensive Informatica IDQ workflows including Filter, Sorter, Key Generator, Labeler, and Address Doctor transformations. Built data quality rules and validation processes aligned with governance principles.",
        "tools": ["Informatica IDQ", "ETL", "Data Quality Rules", "Address Doctor", "Data Governance"],
        "outcome": "Achieved higher data trust and reduced manual data cleaning efforts. Improved efficiency through automation and enhanced decision-making with accurate, standardized data.",
        "what_learned": "Enterprise data quality frameworks and the critical importance of data governance in ensuring reliable analytics and business intelligence.",
        "tags": ["informatica", "data-quality", "etl", "data-governance", "validation"],
        "seo_keywords": ["Informatica IDQ", "data quality framework", "ETL transformations", "data governance"],
        "artifacts": [
            {"name": "IDQ Workflow Screenshots", "type": "screenshot", "url": "/images/informatica-workflow.png", "description": "Data quality transformation mappings"},
            {"name": "Data Quality Rules", "type": "pdf", "url": "/downloads/data-quality-rules.pdf", "description": "Comprehensive data validation rules documentation"},
            {"name": "Before/After Quality Metrics", "type": "screenshot", "url": "/images/dq-metrics.png", "description": "Data quality improvement measurements"}
        ]
    },
    {
        "id": str(uuid.uuid4()),
        "title": "Credit Risk Analysis Dashboard",
        "subtitle": "Tableau dashboard identifying high-risk customer segments and optimizing loan policies",
        "category": "visualization",
        "featured": True,
        "flagship": True,
        "thumbnail_image": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwzfHxkYXRhJTIwYW5hbHl0aWNzfGVufDB8fHx8MTc1ODgzMDg5MHww&ixlib=rb-4.1.0&q=85",
        "hero_image": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwzfHxkYXRhJTIwYW5hbHl0aWNzfGVufDB8fHx8MTc1ODgzMDg5MHww&ixlib=rb-4.1.0&q=85",
        "problem": "Financial institution needed to analyze credit risk data to identify factors contributing to loan defaults and optimize risk management policies.",
        "approach": "Created comprehensive Tableau dashboard with advanced visualizations including heatmaps, histograms, box plots, and bubble charts. Analyzed late payments vs default risk, monthly utilization patterns, and demographic factors.",
        "tools": ["Tableau Public", "SQL", "Excel", "Data Visualization", "Statistical Analysis"],
        "outcome": "Identified high-risk customer segments with over 5 late payments. Discovered utilization thresholds associated with defaults. Highlighted peak loan activity demographics enabling targeted risk mitigation strategies.",
        "what_learned": "Advanced data visualization techniques and the power of interactive dashboards in communicating complex risk analytics to stakeholders.",
        "tags": ["tableau", "credit-risk", "visualization", "dashboard", "risk-analysis"],
        "seo_keywords": ["Tableau dashboard", "credit risk analysis", "data visualization", "loan default prediction"],
        "artifacts": [
            {"name": "Credit Risk Dashboard", "type": "dashboard", "url": "/downloads/credit-risk-dashboard.twbx", "description": "Interactive Tableau dashboard"},
            {"name": "Risk Analysis Report", "type": "pdf", "url": "/downloads/credit-risk-report.pdf", "description": "Detailed findings and recommendations"},
            {"name": "Dashboard Screenshots", "type": "screenshot", "url": "/images/credit-dashboard.png", "description": "Key dashboard visualizations"}
        ],
        "tableau_embed": "https://public.tableau.com/views/CreditRiskAnalysis_Saikat/CREDITRISKANALYSIS?:embed=yes&:display_count=no&:showVizHome=no&:toolbar=no&:animate_transition=yes&:loadOrderID=0",
        "tableau_link": "https://public.tableau.com/app/profile/saikat.saha6567/viz/CreditRiskAnalysis_Saikat/CREDITRISKANALYSIS",
        "hide_view_project": True
    },
    # Lean Six Sigma Projects
    {
        "id": str(uuid.uuid4()),
        "title": "Pareto Analysis for Customer Complaints",
        "subtitle": "Identified top 5 issue categories causing ~80% of customer complaints",
        "category": "process-improvement",
        "featured": False,
        "thumbnail_image": "https://images.unsplash.com/photo-1603975711481-18b7aaca4caa?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwxfHxwcm9jZXNzJTIwaW1wcm92ZW1lbnR8ZW58MHx8fHwxNzU4ODMwOTQzfDA&ixlib=rb-4.1.0&q=85",
        "hero_image": "https://images.unsplash.com/photo-1603975711481-18b7aaca4caa?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwxfHxwcm9jZXNzJTIwaW1wcm92ZW1lbnR8ZW58MHx8fHwxNzU4ODMwOTQzfDA&ixlib=rb-4.1.0&q=85",
        "problem": "Chai Not's operations were experiencing customer satisfaction issues requiring identification of key operational challenges affecting service quality.",
        "approach": "Applied Pareto Principle (80/20 rule) to analyze customer complaints across five categories: wrong orders, service issues, employee performance, health hazards, and stock issues. Conducted statistical analysis to prioritize improvement areas.",
        "tools": ["Excel", "Pareto Analysis", "Statistical Analysis", "Data Visualization"],
        "outcome": "Identified that wrong orders (23%), service issues (20%), and employee performance (17%) account for 80% of complaints. Provided clear prioritization for operational improvements.",
        "what_learned": "The power of Pareto analysis in operational excellence and how focusing on vital few issues can dramatically improve customer satisfaction.",
        "tags": ["pareto", "process-improvement", "customer-satisfaction", "operations", "quality"],
        "seo_keywords": ["Pareto analysis", "process improvement", "customer complaints", "operational excellence"],
        "artifacts": [
            {"name": "Pareto Analysis Chart", "type": "screenshot", "url": "/images/pareto-chart.png", "description": "80/20 analysis of customer complaints"},
            {"name": "Improvement Recommendations", "type": "pdf", "url": "/downloads/pareto-recommendations.pdf", "description": "Action plan for top issues"},
            {"name": "Data Analysis Workbook", "type": "excel", "url": "/downloads/pareto-analysis.xlsx", "description": "Complete analysis with calculations"}
        ]
    },
    {
        "id": str(uuid.uuid4()),
        "title": "Value Stream Mapping - CAVA Food Preparation",
        "subtitle": "Reduced wait times and increased throughput during peak hours",
        "category": "process-improvement", 
        "featured": False,
        "thumbnail_image": "https://images.pexels.com/photos/7653774/pexels-photo-7653774.jpeg",
        "hero_image": "https://images.pexels.com/photos/7653774/pexels-photo-7653774.jpeg",
        "problem": "CAVA's food preparation and service process had bottlenecks causing excessive wait times and inefficient resource utilization during peak operations.",
        "approach": "Applied Lean Six Sigma DMAIC methodology with Value Stream Mapping. Conducted process observation, time studies, and waste identification using the 8 wastes of Lean framework.",
        "tools": ["Lean Six Sigma", "DMAIC", "Value Stream Mapping", "Time Studies", "Process Analysis"],
        "outcome": "Streamlined ingredient preparation workflow, optimized staff allocation during peak hours, implemented visual management systems. Reduced average customer wait time and decreased food waste.",
        "what_learned": "Value stream mapping effectiveness in identifying process inefficiencies and the importance of visual management in operational improvement.",
        "tags": ["vsm", "dmaic", "lean", "process-mapping", "waste-reduction"],
        "seo_keywords": ["value stream mapping", "Lean Six Sigma", "process improvement", "DMAIC methodology"],
        "artifacts": [
            {"name": "Current State VSM", "type": "screenshot", "url": "/images/current-state-vsm.png", "description": "Original process flow mapping"},
            {"name": "Future State VSM", "type": "screenshot", "url": "/images/future-state-vsm.png", "description": "Optimized process design"},
            {"name": "Improvement Results", "type": "pdf", "url": "/downloads/vsm-results.pdf", "description": "Before/after metrics and improvements"}
        ]
    },
    {
        "id": str(uuid.uuid4()),
        "title": "Root Cause Analysis - Medication Error Reduction",
        "subtitle": "Developed systematic approach to reduce wrong medicine administration errors",
        "category": "process-improvement",
        "featured": False,
        "thumbnail_image": "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwyfHxwcm9jZXNzJTIwaW1wcm92ZW1lbnR8ZW58MHx8fHwxNzU4ODMwOTQzfDA&ixlib=rb-4.1.0&q=85",
        "hero_image": "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwyfHxwcm9jZXNzJTIwaW1wcm92ZW1lbnR8ZW58MHx8fHwxNzU4ODMwOTQzfDA&ixlib=rb-4.1.0&q=85",
        "problem": "Healthcare facility experiencing medication administration errors requiring systematic analysis to identify root causes and implement preventive measures.",
        "approach": "Conducted comprehensive Root Cause Analysis using Ishikawa (fishbone) diagram covering Machine, Method, Measurement, Material, Environment, and People factors. Developed phased implementation plan with KPI monitoring.",
        "tools": ["Root Cause Analysis", "Ishikawa Diagram", "FMEA", "KPI Development", "Healthcare Quality"],
        "outcome": "Implemented double-check mechanisms, integrated dosage calculators, established regular device calibration protocols. Promoted accountability culture through non-punitive error reporting system.",
        "what_learned": "Systematic root cause analysis methodology and the importance of culture change in sustainable process improvement initiatives.",
        "tags": ["rca", "fmea", "healthcare", "quality-improvement", "patient-safety"],
        "seo_keywords": ["root cause analysis", "medication errors", "healthcare quality", "patient safety"],
        "artifacts": [
            {"name": "Ishikawa Diagram", "type": "screenshot", "url": "/images/ishikawa-diagram.png", "description": "Root cause analysis fishbone diagram"},
            {"name": "FMEA Analysis", "type": "pdf", "url": "/downloads/medication-fmea.pdf", "description": "Failure mode and effects analysis"},
            {"name": "Implementation Plan", "type": "pdf", "url": "/downloads/rca-implementation.pdf", "description": "Phased improvement roadmap with KPIs"}
        ]
    }
]