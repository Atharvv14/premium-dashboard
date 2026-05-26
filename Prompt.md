Prompt
Context and Role
You are a Frontend Developer who specializes in building modern Saas platforms, you are assigned a task to create and design a high performance website for Software as a Service(SaaS). The application should be realistic and modern. The website must use Motion to create a standalone, React friendly tool that remains the premium choice for layout animation, gestures and transitions.
The webpage must have an engaging user experience with smooth animations, log in processes and user friendly dashboard. The login page should have an Email login and Phone Number Login feature. The Interface should have a chatbot assistant placed at the right bottom of the dashboard.
Objective
Develop a complete responsive webpage that:
Uses smooth animations and transitions using Motion
Provides multiple login methods.
Includes a responsive dashboard with animated components.
Chatbot assistant for navigation and help.
Maintains accessibility, responsiveness, and performance.
Code Quality Requirements
Generate:
Production ready code 
Clean and maintainable architecture
Fully working code 
Proper error handling 
Optimized Performance

UI and Animation Requirements  
Use animations with Motion for:
Page transitions
Login form transitions
Dashboard card animations
Sidebar/menu transitions
Chatbot widget animations
Use Relevant and Interactive motions and animations.
Authentication Page Requirements
Login
The login page must include:
Email Login
Email input field
Password input field
Forgot password option
Remember me checkbox
Phone Number Login
Country code selector
Phone number input field
Send OTP button
OTP verification system
Resend OTP 
Cooldown Timer
OTP Provider
Use Twilio Verify API
OTP expires in 5 mins.
Minimum attempt allowed are 3 
Handle invalid OTP gracefully 
On Wrong OTP : “show Incorrect OTP, X attempts left”. And decrease the number from 3
On 3rd failure: Disable the input and Verify button. Show “ too many attempts. Request for new OTP”.
On expired OTP after 5 mins: Automatically show “ OPT expired. Please request new OTP”
On Twilio API failure: show “ Cound not send OTP. Check your number and try after 30 seconds.”
Secure server side verification only 
 

Proof Requirements
Check Proof for:
Valid email domain
Required password fields - minimum 8 characters, atleast 1 uppercase letters, 1 special characters, and 1 number. 
Phone number validation
OTP verification
Display:
Error states
Success states
Do not submit if the inputs are invalid.
User Persona:
This platform is designed for A SaaS Admin who is managing a team of 12 employees
The dashboard should help users:
Monitor team activity 
Manage notifications
Access AI assistant Support 
Monitor employee productivity 
Use realistic mock data for:
Analytics 
Team activity 
Notification 
AI assistant conversations
User Engagement reports 
Dashboard Requirements
The dashboard should have:
Welcome section
User profile
Navigation sidebar
Overview cards
Active Employees — 10/12 online, trend +2 from yesterday
Tasks Completed Today — 34 tasks, 82% completion rate
Avg Productivity Score — 76%, sparkline chart for last 7 days
Unread Notifications — 5 new, clicking links to the notifications panel
Animate all 4 cards on mount using Motion staggerChildren
Recent activity section: show the last 10 team activity events. Each row must include employee name, action performed, and timestamps. 
Notifications panel: should include 3 types of notifications (info,warning and alert)
AI Assistant 
Settings 
Logouts
DataBase
Create Schemas for:
Users: should include failed attempts and locked until columns to support login lockout
OTP Sessions 
Chat History 
Notifications: include type, user id and is read

 
Chatbot Assistant Requirements
A chatbot assistant must be at the Right Bottom corner of the dashboard.
Features
Floating chatbot
Expandable chatbot window
Smooth open/close animations
User query input field
 
 
Chatbot Purpose
The chatbot should:
Help users navigate the dashboard
Provide quick assistance
Guide users through sections
Handle Groq API errors in the chatbor as:
Network timeout “ taking longer than usual…” 
Any error from Groq, show “ Assistant is temporarily unavailable” with a “ Try again” button
Chat history must remain visible and functional even when the Groq API is down 
 
Backend Requirements
Do backend authentication for:
Email/password login : must allow 5 failed attempts and then lock the account for 15 minutes. Show the countdown timer on the login form during lockout. 
OTP verification
Use:
JWT authentication
Secure password hashing
 
Performance Requirements
Optimize:
Lazy loading for heavy dashboard components
Animation performance as specified in the UI and Animation Requirements section above 
API response handling for:
Twilio Verify API 
Groq AI API 
Next.js Auth API 
ProstgreSQL/Prisma
Ensure:
Fast page loading
Smooth interactions  
 


Error Handling Requirements
Handle:
Invalid login attempts
OTP failures as described in the OTP Provider Section Above
API failures as described in the API response Handling section above
Chatbot loading errors as described in the Chatbot Assistant Requirements section above 
Display:
Structured error messages
Retry options
Graceful fallback states
 
Documentation Requirements
Provide documentation for:
Folder structure
Authentication flow
Motion animation setup
Environment variables
API routes
Deployment instructions
 

Technology Stack
Frontend
Next.js
Motion (Framer Motion)
Tailwind CSS
Backend
Next.js API Routes
 PostgreSQL with Prisma ORM
bcrypt
dotenv
Authentication
JWT Authentication
AI Chatbot:
Groq AI Model: llama-3.3-70b-versatile 

Deployment Targets

Frontend Deployment
Vercel

Backend + Database
Railway PostgreSQL

Include:
- Environment variable setup
- Prisma migration commands
- Production build instructions
- Deployment optimization
Expected Output
Provide: 
Complete folder structure 
Frontend Implemented 
Backend Implemented 
Authentication flow 
High Animations setup from Motion
Deployment instructions 
Api routes 
The implementation must be fully runnable and production-ready. 

