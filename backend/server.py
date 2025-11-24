from fastapi import FastAPI, APIRouter, HTTPException
from fastapi.staticfiles import StaticFiles
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app
app = FastAPI(title="Saikat Saha Portfolio API", version="1.0.0")

# Create router with /api prefix
api_router = APIRouter(prefix="/api")

# Models
class ContactSubmission(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    subject: str
    message: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class ContactSubmissionCreate(BaseModel):
    name: str
    email: EmailStr
    subject: str
    message: str

class ProjectArtifact(BaseModel):
    name: str
    type: str  # 'notebook', 'dataset', 'screenshot', 'dashboard', 'pdf'
    url: str
    size: Optional[str] = None
    description: Optional[str] = None

class Project(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    subtitle: str
    category: str  # 'forecasting', 'optimization', 'analytics', 'teaching', etc.
    featured: bool = False
    thumbnail_image: str
    hero_image: str
    problem: str
    approach: str
    tools: List[str]
    outcome: str
    what_learned: str
    tags: List[str]
    seo_keywords: List[str]
    artifacts: List[ProjectArtifact]
    github_link: Optional[str] = None
    colab_link: Optional[str] = None
    tableau_embed: Optional[str] = None
    powerbi_embed: Optional[str] = None
    privacy_note: Optional[str] = None
    created_date: datetime = Field(default_factory=datetime.utcnow)

class Experience(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    company: str
    position: str
    location: str
    duration: str
    description: List[str]
    technologies: List[str]

class Education(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    institution: str
    degree: str
    location: str
    duration: str
    gpa: Optional[str] = None
    coursework: List[str]

class Skill(BaseModel):
    category: str
    skills: List[str]

class PortfolioData(BaseModel):
    personal_info: Dict[str, Any]
    about: str
    skills: List[Skill]
    experience: List[Experience]
    education: List[Education]

# Portfolio data initialization
async def initialize_portfolio_data():
    """Initialize portfolio with Saikat's data"""
    
    portfolio_data = {
        "personal_info": {
            "name": "Saikat Saha",
            "title": "Data-Driven MBA Candidate (Class of 2025)",
            "tagline": "Transforming complex data into actionable business insights",
            "location": "Atlanta, GA",
            "phone": "+1-804-791-8050",
            "email": "ssaha@wm.edu",
            "linkedin": "https://www.linkedin.com/in/saikat-saha14/",
            "github": "https://github.com/ssaha1327",
            "portfolio_url": "https://tinyurl.com/saikatport",
            "profile_image": "/images/saikat-profile.jpg"
        },
        "about": "Data-driven MBA candidate with 4+ years of experience in business analysis, financial modeling, and BI reporting across manufacturing, consulting, and academia. Skilled in Excel (VBA, pivot tables, macros), SQL, Python, Tableau, and Power BI with proven ability to automate workflows, build KPIs, and deliver insights that improve decision-making. Certified Lean Six Sigma Green Belt with expertise in root cause analysis, process improvement, and metric development.",
        "skills": [
            {
                "category": "Agentic AI & GenAI",
                "skills": ["Agentic AI", "Multi-Agent Systems", "Lang Chain", "Lang Graph", "Retrieval-Augmented Generation (RAG)", "Prompt Engineering", "Vector Databases (Pinecone, FAISS)", "Generative AI (LLMs like GPT-4, Claude, Gemini)"]
            },
            {
                "category": "Analytics & BI",
                "skills": ["Power BI", "Tableau", "Excel (VBA, Macros, Pivot Tables)", "Statistical Modeling", "Financial Modeling"]
            },
            {
                "category": "Programming & Data",
                "skills": ["Python (Pandas, NumPy, Scikit-learn)", "SQL (MySQL, PostgreSQL, BigQuery)", "Apache Spark", "ETL Pipelines", "Machine Learning"]
            },
            {
                "category": "Process Improvement",
                "skills": ["Lean Six Sigma Green Belt", "Root Cause Analysis", "Value Stream Mapping", "DMAIC", "Process Automation"]
            },
            {
                "category": "Cloud & Data Systems",
                "skills": ["AWS Cloud Practitioner", "Snowflake", "MongoDB", "Informatica IDQ", "Google Analytics"]
            },
            {
                "category": "Marketing & Management",
                "skills": ["HubSpot Marketing & Sales", "Project Management Professional", "CRM Management", "Agile Methodology", "Team Leadership"]
            }
        ],
        "experience": [
            {
                "company": "VroomBricks Inc.",
                "position": "Data & Business Intelligence Analyst",
                "location": "Hampton, VA",
                "duration": "Aug 2025 - Present",
                "description": [
                    "Built AI-powered admin dashboards (Power BI, Tableau) to track transaction progress, user engagement funnels, and stakeholder responsiveness, reducing deal bottlenecks by identifying delays caused by relocation concierges, attorneys, and lenders",
                    "Prototyped Agentic AI workflows (Lang Chain, Lang Graph) for automated reminders and predictive deadline management, improving calendar adherence and cutting missed task deadlines by 25%",
                    "Applied ML models (clustering, forecasting, anomaly detection) on property and transaction data to surface drop-off points, forecast workload peaks, and recommend interventions that improved conversion rates and reduced average transaction completion time"
                ],
                "technologies": ["Power BI", "Tableau", "Lang Chain", "Lang Graph", "Machine Learning", "Clustering", "Forecasting", "Anomaly Detection"]
            },
            {
                "company": "Mason School of Business, William & Mary",
                "position": "Graduate Assistant - Data Analytics & Business Intelligence",
                "location": "Williamsburg, VA",
                "duration": "Sep 2024 - May 2025",
                "description": [
                    "Delivered Excel (VBA, pivot tables, macros) and Python analytics labs for 40+ MBA students",
                    "Created reusable templates that improved classroom efficiency by 35%",
                    "Taught financial modeling using linear programming (Solver) for cost/revenue optimization"
                ],
                "technologies": ["Excel VBA", "Python", "Linear Programming", "Solver"]
            },
            {
                "company": "Sumitomo Drive Technologies",
                "position": "Financial / Business Analyst Intern",
                "location": "Chesapeake, VA",
                "duration": "Jun 2024 - Aug 2024",
                "description": [
                    "Addressed 6-month forecasting lag by integrating external shipment data (FedEx, UPS, Amazon)",
                    "Built Python models (FB Prophet, ARIMA, SARIMAX) reducing planning errors by 15%",
                    "Automated ETL workflows reducing reporting cycle times by 40%"
                ],
                "technologies": ["Python", "Prophet", "ARIMA", "SARIMAX", "SQL", "ETL"]
            },
            {
                "company": "Capgemini",
                "position": "Consultant - BI & Product Strategy",
                "location": "Kolkata, India",
                "duration": "Aug 2021 - Jul 2023",
                "description": [
                    "Designed Tableau dashboards providing executives with real-time workforce visibility",
                    "Improved resource allocation by 15% across HP and Kohler projects",
                    "Implemented automation scripts achieving 100% reporting accuracy"
                ],
                "technologies": ["Tableau", "Excel", "Python", "Go", "Statistical Modeling"]
            },
            {
                "company": "Capgemini",
                "position": "Sr. Software Engineer",
                "location": "Gandhinagar, India",
                "duration": "Sep 2019 - Aug 2021",
                "description": [
                    "Designed SQL-based backend systems for healthcare applications",
                    "Supported $80K+ client launches increasing product renewals by 30%",
                    "Automated QA pipelines accelerating release cycles by 50%"
                ],
                "technologies": ["SQL", "Python", "Selenium", "Backend Development"]
            }
        ],
        "education": [
            {
                "institution": "Mason School of Business, William & Mary",
                "degree": "MBA, Business Analytics & Supply Chain",
                "location": "Williamsburg, VA",
                "duration": "Aug 2023 - May 2025",
                "gpa": "3.74/4.0",
                "coursework": ["Data Analysis", "Supply Chain Management", "Finance", "Operations", "Marketing"]
            },
            {
                "institution": "Vellore Institute of Technology",
                "degree": "Bachelors of Technology, Chemical Engineering",
                "location": "Vellore, India",
                "duration": "Sep 2015 - May 2019",
                "gpa": "8.14/10.0",
                "coursework": ["Heat Transfer", "Thermodynamics", "Mass Transfer", "Environmental Engineering"]
            }
        ]
    }
    
    # Check if portfolio data exists, update it to reflect changes
    existing = await db.portfolio.find_one({"type": "main"})
    if existing:
        await db.portfolio.update_one({"type": "main"}, {"$set": {"data": portfolio_data}})
    else:
        await db.portfolio.insert_one({"type": "main", "data": portfolio_data})
    
    # Initialize projects data - SQL project at top as requested
    projects_data = [
        {
            "id": str(uuid.uuid4()),
            "title": "Improving Fulfillment and Logistics Performance at Amazon",
            "subtitle": "SQL database analysis identifying root causes of delays and cost optimization strategies",
            "category": "sql-analytics",
            "featured": True,
            "flagship": True,
            "thumbnail_image": "https://images.unsplash.com/photo-1590497008246-8f3634db768b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwyfHxsb2dpc3RpY3MlMjBvcHRpbWl6YXRpb258ZW58MHx8fHwxNzU4ODMxOTc1fDA&ixlib=rb-4.1.0&q=85",
            "hero_image": "https://images.unsplash.com/photo-1590497008246-8f3634db768b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwyfHxsb2dpc3RpY3MlMjBvcHRpbWl6YXRpb258ZW58MHx8fHwxNzU4ODMxOTc1fDA&ixlib=rb-4.1.0&q=85",
            "problem": "Amazon's advanced logistics network encountered challenges with order fulfillment delays and rising shipping costs, impacting customer satisfaction and increasing operational expenses across global operations.",
            "approach": "Developed comprehensive relational database schema tracking customer orders, product details, and shipping outcomes. Created 20 complex SQL queries analyzing patterns across orders, regions, and shipping modes to identify root causes of delays and cost inefficiencies.",
            "tools": ["SQL", "MySQL", "Database Design", "Data Analysis", "Relational Schema", "Query Optimization"],
            "outcome": "Identified Western Europe, Central America, and Southern Europe as regions with maximum negative profit orders. Discovered Second Class shipping had highest delivery delays. Provided data-driven recommendations for logistics optimization, regional strategy improvements, and shipping mode selection.",
            "what_learned": "Advanced SQL query development, database normalization techniques, and the critical importance of data-driven decision making in large-scale logistics operations.",
            "tags": ["sql", "database", "logistics", "amazon", "fulfillment", "optimization", "data-analysis"],
            "seo_keywords": ["SQL database design", "logistics optimization", "fulfillment analysis", "Amazon operations", "supply chain analytics"],
            "artifacts": [
                {"name": "Database Schema", "type": "screenshot", "url": "/images/amazon-database-schema.png", "description": "Complete relational database design with ER diagram"},
                {"name": "SQL Query Portfolio", "type": "pdf", "url": "/downloads/amazon-sql-queries.pdf", "description": "All 20 SQL queries with explanations and results"},
                {"name": "Management Recommendations", "type": "pdf", "url": "/downloads/amazon-logistics-recommendations.pdf", "description": "Comprehensive analysis and strategic recommendations"}
            ],
            "github_link": "https://customer-assets.emergentagent.com/job_portfolio-faang/artifacts/9wm4fwd1_SqlProject.pdf"
        },
        {
            "id": str(uuid.uuid4()),
            "title": "VBA-Based Shake Ordering Solution for Iron-Bound GYM",
            "subtitle": "Automated ordering system reducing wait times and streamlining operations",
            "category": "automation",
            "featured": False,
            "thumbnail_image": "https://images.unsplash.com/photo-1593937505566-64f33d148915?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHwyfHxidXNpbmVzcyUyMGF1dG9tYXRpb258ZW58MHx8fHwxNzU4ODMxOTcwfDA&ixlib=rb-4.1.0&q=85",
            "hero_image": "https://images.unsplash.com/photo-1593937505566-64f33d148915?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHwyfHxidXNpbmVzcyUyMGF1dG9tYXRpb258ZW58MHx8fHwxNzU4ODMxOTcwfDA&ixlib=rb-4.1.0&q=85",
            "problem": "Iron-Bound Gym experienced significant wait times at their protein shake bar, causing customer dissatisfaction, operational bottlenecks, and reduced sales due to limited personnel and ordering inefficiencies.",
            "approach": "Developed comprehensive VBA-based ordering system with intuitive user interface allowing pre-workout order placement. Created automated calculation system for 22 different shake options across 3 categories with add-ins and tax calculations. Implemented scheduling system for optimal resource allocation.",
            "tools": ["Excel VBA", "User Interface Design", "Business Process Automation", "Database Management", "Report Generation"],
            "outcome": "Streamlined ordering process enabling advance orders, reduced wait times and customer congestion. Generated comprehensive management reports including sales analysis, customer preferences, operational efficiency metrics, and automated tax calculations for regulatory compliance.",
            "what_learned": "VBA programming for business automation, user interface design principles, and the importance of process optimization in small business operations.",
            "tags": ["vba", "excel", "automation", "business-process", "user-interface", "operations"],
            "seo_keywords": ["Excel VBA automation", "business process improvement", "ordering system", "gym management", "operational efficiency"],
            "artifacts": [
                {"name": "VBA Application Demo", "type": "screenshot", "url": "/images/vba-ordering-interface.png", "description": "User interface screenshots showing ordering process"},
                {"name": "Management Reports", "type": "excel", "url": "/downloads/gym-management-reports.xlsx", "description": "Automated reporting system with sales and operational metrics"},
                {"name": "VBA Source Code", "type": "zip", "url": "/downloads/ironbound-gym-vba.zip", "description": "Complete VBA project files and documentation"}
            ],
            "github_link": "https://customer-assets.emergentagent.com/job_portfolio-faang/artifacts/xwee05lj_Excel_VBA_Experience.pdf"
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Financial Forecasting & Market Analysis",
            "subtitle": "Forecasts within ±5% of actuals; reduced planning errors by 15%",
            "category": "forecasting",
            "featured": True,
            "flagship": True,
            "thumbnail_image": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwyfHxkYXRhJTIwYW5hbHl0aWNzfGVufDB8fHx8MTc1ODgzMDg5MHww&ixlib=rb-4.1.0&q=85",
            "hero_image": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwyfHxkYXRhJTIwYW5hbHl0aWNzfGVufDB8fHx8MTc1ODgzMDg5MHww&ixlib=rb-4.10&q=85",
            "problem": "6-month forecasting lag and seasonality blind spots causing inventory misallocation at Sumitomo Drive Technologies.",
            "approach": "Developed comprehensive financial forecasts using bottom-up budgeting techniques and macroeconomic data. Applied machine learning models (ARIMA, SARIMA, Random Forest, XG Boost) to enhance forecasting accuracy, achieving sales predictions within 5% of actuals.",
            "tools": ["Python", "Pandas", "Prophet", "ARIMA", "SARIMAX", "XGBoost", "Random Forest", "SQL", "BigQuery", "Power BI"],
            "outcome": "Achieved predictions within 5% accuracy and reduced planning errors by 15%. Enhanced decision-making capabilities by providing accurate and industry-specific forecasts. Improved market insights through innovative analysis tools.",
            "what_learned": "Advanced time series forecasting techniques and the critical importance of external data integration for improving prediction accuracy. Demonstrated the value of advanced analytics and machine learning in addressing complex financial challenges.",
            "tags": ["forecasting", "time-series", "Prophet", "ARIMA", "Python", "finance", "supply-chain", "machine-learning"],
            "seo_keywords": ["financial forecasting", "time series analysis", "Prophet model", "supply chain analytics", "Python forecasting"],
            "artifacts": [
                {"name": "Forecasting Notebook", "type": "notebook", "url": "/downloads/forecasting-analysis.ipynb", "description": "Complete Python analysis with Prophet and ARIMA models"},
                {"name": "Sample Dataset", "type": "dataset", "url": "/downloads/sample-shipment-data.csv", "description": "Synthetic shipment data for reproduction"},
                {"name": "Power BI Dashboard", "type": "screenshot", "url": "/images/powerbi-forecast-dashboard.png", "description": "Executive dashboard screenshots"}
            ],
            "github_link": "https://github.com/ssaha1327/Financial-Forecasting-Market-Analysis",
            "colab_link": "https://colab.research.google.com/github/saikatsaha/financial-forecasting/blob/main/analysis.ipynb",
            "privacy_note": "Original shipment data anonymized for confidentiality. Synthetic dataset provided for reproduction."
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Supply Chain Network Optimization",
            "subtitle": "Reduced transportation costs 15-20% across regions",
            "category": "optimization",
            "featured": True,
            "flagship": True,
            "thumbnail_image": "https://images.unsplash.com/photo-1554769944-3138b076c38a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwzfHxsb2dpc3RpY3MlMjBvcHRpbWl6YXRpb258ZW58MHx8fHwxNzU4ODMxOTc1fDA&ixlib=rb-4.1.0&q=85",
            "hero_image": "https://images.unsplash.com/photo-1554769944-3138b076c38a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwzfHxsb2dpc3RpY3MlMjBvcHRpbWl6YXRpb258ZW58MHx8fHwxNzU4ODMxOTc1fDA&ixlib=rb-4.1.0&q=85",
            "problem": "ECO Goods operated with single-facility network causing high transport costs and underutilized capacity across regions.",
            "approach": "Applied linear programming using Excel Solver and Python OR-Tools for facility location optimization. Implemented Monte Carlo simulation for risk sensitivity analysis.",
            "tools": ["Excel Solver", "Python", "OR-Tools", "PuLP", "Monte Carlo Simulation", "Matplotlib", "Pandas"],
            "outcome": "Achieved 15-20% reduction in transportation costs and optimized capacity utilization across multiple facilities.",
            "what_learned": "Linear programming applications in supply chain and the importance of scenario planning in optimization decisions.",
            "tags": ["supply-chain", "optimization", "linear-programming", "facility-location", "solver", "monte-carlo"],
            "seo_keywords": ["supply chain optimization", "linear programming", "facility location", "Excel solver", "OR-Tools"],
            "artifacts": [
                {"name": "Excel Optimization Model", "type": "excel", "url": "/downloads/supply-chain-optimization.xlsx", "description": "Complete Excel Solver model with scenarios"},
                {"name": "Python OR-Tools Script", "type": "notebook", "url": "/downloads/or-tools-optimization.py", "description": "Python implementation using OR-Tools"},
                {"name": "Cost Analysis Charts", "type": "screenshot", "url": "/images/cost-optimization-charts.png", "description": "Before/after cost comparison visualizations"}
            ],
            "github_link": "https://github.com/ssaha1327/Supply-Chain-Network-Optimization"
        },
        {
            "id": str(uuid.uuid4()),
            "title": "VC Funding Analysis During Economic Downturn",
            "subtitle": "Identified sector & regional funding disparities (software +35% funding)",
            "category": "analytics",
            "featured": True,
            "thumbnail_image": "https://images.unsplash.com/photo-1608222351212-18fe0ec7b13b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHw0fHxkYXRhJTIwYW5hbHl0aWNzfGVufDB8fHx8MTc1ODgzMDg5MHww&ixlib=rb-4.1.0&q=85",
            "hero_image": "https://images.unsplash.com/photo-1608222351212-18fe0ec7b13b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHw0fHxkYXRhJTIwYW5hbHl0aWNzfGVufDB8fHx8MTc1ODgzMDg5MHww&ixlib=rb-4.1.0&q=85",
            "problem": "Understanding how the 2007-2009 financial crisis affected venture capital funding patterns and acquisition outcomes across sectors and regions.",
            "approach": "Processed Crunchbase dataset (~160k rows, 79 variables) using statistical analysis. Applied ANOVA and regression modeling for sector and regional comparisons.",
            "tools": ["Python", "Pandas", "Statsmodels", "Matplotlib", "Seaborn", "Jupyter", "SQL"],
            "outcome": "Software sector received 35% higher funding during downturn; SF region showed 40% funding concentration; late-stage funding dropped 25%.",
            "what_learned": "Statistical analysis techniques for large datasets and the impact of economic cycles on investment patterns.",
            "tags": ["vc", "crunchbase", "regression", "anova", "financial-research", "statistical-analysis"],
            "seo_keywords": ["venture capital analysis", "Crunchbase data", "financial crisis impact", "startup funding research"],
            "artifacts": [
                {"name": "Analysis Notebook", "type": "notebook", "url": "/downloads/vc-funding-analysis.ipynb", "description": "Complete statistical analysis with visualizations"},
                {"name": "Research Summary", "type": "pdf", "url": "/downloads/vc-research-summary.pdf", "description": "Key findings and methodology overview"},
                {"name": "Sector Analysis Charts", "type": "screenshot", "url": "/images/vc-sector-charts.png", "description": "Funding distribution by sector and region"}
            ]
        }
    ]
    
    # Import additional projects
    from additional_projects import additional_projects
    
    # Combine all projects
    all_projects = projects_data + additional_projects
    
    # Check if projects exist, clear and rebuild to ensure latest data
    existing_projects = await db.projects.count_documents({})
    if existing_projects > 0:
        await db.projects.delete_many({})
    
    # Insert all projects
    for project in all_projects:
        await db.projects.insert_one(project)

# API Routes
@api_router.get("/")
async def root():
    return {"message": "Portfolio API is running"}

@api_router.get("/portfolio")
async def get_portfolio():
    """Get complete portfolio data"""
    portfolio = await db.portfolio.find_one({"type": "main"})
    if not portfolio:
        raise HTTPException(status_code=404, detail="Portfolio data not found")
    return portfolio["data"]

@api_router.get("/projects")
async def get_projects(featured: Optional[bool] = None, category: Optional[str] = None):
    """Get all projects with optional filtering"""
    query = {}
    if featured is not None:
        query["featured"] = featured
    if category:
        query["category"] = category
    
    projects = await db.projects.find(query, {"_id": 0}).to_list(100)
    return projects

@api_router.get("/projects/{project_id}")
async def get_project(project_id: str):
    """Get specific project details"""
    project = await db.projects.find_one({"id": project_id}, {"_id": 0})
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    return project

@api_router.post("/contact")
async def submit_contact(contact: ContactSubmissionCreate):
    """Submit contact form"""
    contact_submission = ContactSubmission(**contact.dict())
    await db.contact_submissions.insert_one(contact_submission.dict())
    return {"message": "Contact form submitted successfully", "id": contact_submission.id}

@api_router.get("/contact")
async def get_contact_submissions():
    """Get all contact submissions (admin only)"""
    submissions = await db.contact_submissions.find({}, {"_id": 0}).to_list(100)
    return submissions

@api_router.post("/analytics/download/{artifact_id}")
async def track_download(artifact_id: str):
    """Track artifact downloads for analytics"""
    tracking_data = {
        "artifact_id": artifact_id,
        "timestamp": datetime.utcnow(),
        "action": "download"
    }
    await db.analytics.insert_one(tracking_data)
    return {"message": "Download tracked"}

# Static files for downloads and images (must be before router)
from pathlib import Path
downloads_dir = ROOT_DIR / "downloads"
images_dir = ROOT_DIR / "images"

# Create directories if they don't exist
downloads_dir.mkdir(exist_ok=True)
images_dir.mkdir(exist_ok=True)

app.mount("/downloads", StaticFiles(directory=str(downloads_dir)), name="downloads")
app.mount("/images", StaticFiles(directory=str(images_dir)), name="images")

# Include router in main app
app.include_router(api_router)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def startup_event():
    await initialize_portfolio_data()
    logger.info("Portfolio data initialized")

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()