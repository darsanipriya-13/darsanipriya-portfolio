from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, HRFlowable

pdf_filename = 'public/resume.pdf'
doc = SimpleDocTemplate(
    pdf_filename,
    pagesize=letter,
    leftMargin=36,
    rightMargin=36,
    topMargin=30,
    bottomMargin=30
)

styles = getSampleStyleSheet()

primary_color = colors.HexColor('#0F172A')
secondary_text = colors.HexColor('#334155')
accent_blue = colors.HexColor('#1D4ED8')

title_style = ParagraphStyle(
    'DocTitle',
    parent=styles['Normal'],
    fontName='Helvetica-Bold',
    fontSize=17,
    leading=21,
    alignment=1,
    textColor=primary_color
)

subtitle_style = ParagraphStyle(
    'DocSubTitle',
    parent=styles['Normal'],
    fontName='Helvetica-Bold',
    fontSize=9,
    leading=12,
    alignment=1,
    textColor=accent_blue
)

contact_style = ParagraphStyle(
    'DocContact',
    parent=styles['Normal'],
    fontName='Helvetica',
    fontSize=8.5,
    leading=11.5,
    alignment=1,
    textColor=secondary_text
)

heading_style = ParagraphStyle(
    'SectionHeading',
    parent=styles['Normal'],
    fontName='Helvetica-Bold',
    fontSize=10,
    leading=13,
    textColor=primary_color,
    spaceBefore=5,
    spaceAfter=2
)

body_style = ParagraphStyle(
    'Body',
    parent=styles['Normal'],
    fontName='Helvetica',
    fontSize=8.2,
    leading=11.2,
    textColor=primary_color
)

bullet_style = ParagraphStyle(
    'BulletText',
    parent=styles['Normal'],
    fontName='Helvetica',
    fontSize=8.2,
    leading=11.2,
    textColor=primary_color,
    leftIndent=10,
    spaceBefore=1,
    spaceAfter=1
)

project_title_style = ParagraphStyle(
    'ProjectTitle',
    parent=styles['Normal'],
    fontName='Helvetica-Bold',
    fontSize=8.8,
    leading=11.8,
    textColor=primary_color,
    spaceBefore=3
)

link_style = ParagraphStyle(
    'LinkText',
    parent=styles['Normal'],
    fontName='Helvetica',
    fontSize=7.8,
    leading=10.8,
    textColor=accent_blue,
    leftIndent=10
)

story = []

# Document Header
story.append(Paragraph('DARSANI PRIYA RJ', title_style))
story.append(Spacer(1, 2))
story.append(Paragraph('Computer Science & Engineering Student | Software Development | AI & Generative AI', subtitle_style))
story.append(Spacer(1, 2))
contact_line = 'darsanipriya13@gmail.com &nbsp;|&nbsp; 8870240480 &nbsp;|&nbsp; <a href="https://www.linkedin.com/in/darsanipriya13" color="#1D4ED8">linkedin.com/in/darsanipriya13</a> &nbsp;|&nbsp; <a href="https://github.com/darsanipriya-13" color="#1D4ED8">github.com/darsanipriya-13</a> &nbsp;|&nbsp; <a href="https://www.hackerrank.com/profile/darsanipriya13" color="#1D4ED8">hackerrank.com/profile/darsanipriya13</a>'
story.append(Paragraph(contact_line, contact_style))
story.append(Spacer(1, 4))
story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor('#64748B'), spaceBefore=2, spaceAfter=4))

def add_section(title):
    story.append(Paragraph(title, heading_style))
    story.append(HRFlowable(width="100%", thickness=0.5, color=colors.HexColor('#CBD5E1'), spaceBefore=1, spaceAfter=3))

# Professional Summary
add_section('PROFESSIONAL SUMMARY')
story.append(Paragraph('Third-year B.E. Computer Science and Engineering student with hands-on experience building machine learning, NLP, RAG-based and full-stack applications. Skilled in Python, Java, C, JavaScript, SQL and modern development tools. Interested in software engineering and AI-driven solutions, with project experience spanning predictive modeling, chatbot development and web applications.', body_style))

# Education
add_section('EDUCATION')
story.append(Paragraph('<b>B.E. Computer Science and Engineering</b> &nbsp;|&nbsp; Nandha Engineering College (Autonomous), Erode &nbsp;|&nbsp; <b>2024–2028</b>', body_style))

# Technical Skills
add_section('TECHNICAL SKILLS')
skills = [
    '<b>Programming:</b> Python, Java, C, JavaScript',
    '<b>Core:</b> Data Structures, Algorithms, Object-Oriented Programming, SQL',
    '<b>AI / ML:</b> Machine Learning, Deep Learning, NLP, LSTM, Generative AI, LLMs, RAG, Prompt Engineering, Embeddings',
    '<b>Frameworks & Libraries:</b> TensorFlow, Keras, LangChain, React, Streamlit, Gradio',
    '<b>Databases:</b> ChromaDB, Supabase',
    '<b>Tools:</b> VS Code, Google Colab, Git, GitHub, Ollama'
]
for sk in skills:
    story.append(Paragraph(sk, bullet_style))

# Projects
add_section('PROJECTS')

projects = [
    (
        '1. EnergyCast AI – Energy Consumption Forecasting System',
        '<a href="https://github.com/darsanipriya-13/energycast-ai.git" color="#1D4ED8">https://github.com/darsanipriya-13/energycast-ai.git</a> &nbsp;|&nbsp; <a href="https://energycast-ai.onrender.com/" color="#1D4ED8">https://energycast-ai.onrender.com/</a>',
        'Built an LSTM-based application to forecast a country\'s next-year energy consumption from historical data; implemented preprocessing, normalization, model training and evaluation with a country-based prediction interface.',
        '<b>Technologies:</b> Python, TensorFlow/Keras, LSTM, Pandas, NumPy, Gradio'
    ),
    (
        '2. SMS Spam Detection System',
        '<a href="https://github.com/darsanipriya-13/sms_shield_ai.git" color="#1D4ED8">https://github.com/darsanipriya-13/sms_shield_ai.git</a> &nbsp;|&nbsp; <a href="https://sms-shield-ai.onrender.com" color="#1D4ED8">https://sms-shield-ai.onrender.com</a>',
        'Developed an NLP-based deep-learning application to classify SMS messages as spam or legitimate using text preprocessing, tokenization, sequence padding and LSTM; evaluated using accuracy, precision, recall, F1-score and a confusion matrix.',
        '<b>Technologies:</b> Python, NLP, TensorFlow/Keras, LSTM, Gradio'
    ),
    (
        '3. College AI Assistant – RAG-Based Chatbot',
        '',
        'Developed a college-information chatbot covering admissions, departments, faculty, courses, fees and placements using document ingestion, chunking, embeddings and vector retrieval for context-aware responses.',
        '<b>Technologies:</b> Python, RAG, LangChain, Ollama, ChromaDB, Streamlit'
    ),
    (
        '4. ResearchLens – AI-Powered Research Discovery Platform',
        '<a href="https://github.com/darsanipriya-13/ResearchLens.git" color="#1D4ED8">https://github.com/darsanipriya-13/ResearchLens.git</a>',
        'Developed a platform to discover research papers and explore related projects, connecting academic resources with practical implementations.',
        '<b>Technologies:</b> React, TypeScript, AI Integration, Web Development'
    ),
    (
        '5. Tax Reminder & Payment Tracker – Civic Utility Concept',
        '',
        'Designed a digital tax-tracking concept for annual house, water and drainage taxes, organizing amounts, due dates, payment status and deadline reminders.',
        '<b>Technologies:</b> Concept & Civic Utility Application Architecture'
    )
]

for p_title, p_links, p_desc, p_tech in projects:
    story.append(Paragraph(p_title, project_title_style))
    if p_links:
        story.append(Paragraph(p_links, link_style))
    story.append(Paragraph(p_desc, bullet_style))
    story.append(Paragraph(p_tech, bullet_style))

# Achievements
add_section('ACHIEVEMENTS')
story.append(Paragraph('&bull; <b>Ideathon Participant</b> – Shortlisted through multiple rounds for presenting solutions to real-world problem statements.', bullet_style))
story.append(Paragraph('&bull; <b>HACKTHON\'26</b> – Final-round participant; collaborated with a team to build and present a working solution.', bullet_style))

# Certifications & Workshops
add_section('CERTIFICATIONS & WORKSHOPS')
story.append(Paragraph('&bull; <b>Building LLMs from Scratch</b> – Hands-on Workshop, Kumaraguru College of Technology', bullet_style))
story.append(Paragraph('&bull; <b>Generative AI Workshop</b>', bullet_style))
story.append(Paragraph('&bull; <b>Prompt Engineering Workshop</b>', bullet_style))

# Languages
add_section('LANGUAGES')
story.append(Paragraph('Tamil (Native), English (Fluent)', body_style))

doc.build(story)
print('PDF successfully built at', pdf_filename)
