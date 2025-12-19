# First Draft Solutions

An AI-powered grant application generator that analyzes grant documents and creates tailored first drafts. Built with React, TypeScript, and OpenAI GPT-4.

![First Draft Solutions](https://img.shields.io/badge/Status-POC-blue)
![React](https://img.shields.io/badge/React-18.3-61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-38bdf8)

## 🚀 Features

- **PDF Upload & Analysis**: Drag-and-drop PDF grant documents for automatic text extraction
- **AI-Powered Analysis**: OpenAI GPT-4 analyzes grant requirements, sections, and criteria
- **Dynamic Questionnaire**: Tailored questions generated based on specific grant requirements
- **Professional Draft Generation**: AI creates comprehensive, formatted grant proposals
- **Local Storage**: All progress saved locally in your browser
- **Modern UI**: Beautiful, responsive interface with Tailwind CSS
- **Download & Copy**: Export drafts as Markdown files or copy to clipboard

## 🛠️ Tech Stack

- **Frontend Framework**: React 18.3
- **Language**: TypeScript 5.9
- **Build Tool**: Vite 7.2
- **Styling**: Tailwind CSS
- **UI Components**: Custom components with shadcn/ui patterns
- **State Management**: Zustand with persistence
- **AI Integration**: OpenAI GPT-4o
- **PDF Processing**: PDF.js (pdfjs-dist)
- **Form Handling**: react-hook-form
- **Markdown Rendering**: react-markdown with remark-gfm

## 📋 Prerequisites

- Node.js 18+ and npm
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

## 🏃‍♂️ Getting Started

### Installation

```bash
# Clone or navigate to project
cd grant-app

# Copy environment file
cp .env.example .env

# Add your OpenAI API key to .env
# VITE_OPENAI_API_KEY=sk-your-key-here

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Environment Setup

Create a `.env` file in the root directory:

```bash
VITE_OPENAI_API_KEY=sk-your-openai-api-key-here
```

Get your API key from [OpenAI Platform](https://platform.openai.com/api-keys).

**⚠️ Security Note**: Never commit your `.env` file to version control. It's already included in `.gitignore`.

## 📖 How to Use

### 1. Launch the App

Open `http://localhost:5173` in your browser (make sure your `.env` file is configured).

### 2. Upload Grant Document

- Click or drag-and-drop a PDF file (max 10MB)
- The app extracts text automatically
- Click "Continue"

### 3. Provide Company Context

- Fill in information about your organization
- Include mission, target audience, accomplishments
- Describe your project and team
- This context helps generate better grant answers

### 4. Review Analysis

- AI analyzes the grant and extracts:
  - Grant title and description
  - Required sections

### 4. Answer Questions

- Deadlines
- Review the analysis and click "Answer Questions"

### 3. Answer Questions

- Answer tailored questions one by one

### 5. Review Draft automatically

- Navigate between questions using Previous/Next
- Click "Generate Draft" when complete

### 6. Review Draft

- View **ready-to-submit answers** for each grant question
- Each answer is formatted to match the exact question from the grant
- Respects word limits when specified
- Copy to clipboard or download as Markdown
- Paste directly into your grant application!
- Regenerate with different context if needed

## 🗂️ Project Structure

```
src/
├── components/
│   ├── ui/              # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   └── Textarea.tsx
│   ├── Analysis.tsx     # Grant analysis display
│   ├── ApiKeySettings.tsx
│   ├── DraftPreview.tsx # Final draft display
│   ├── FileUpload.tsx   # PDF upload component
│   └── Questionnaire.tsx
├── lib/
│   └── utils.ts         # Utility functions
├── services/
│   ├── openai.ts        # OpenAI API integration
│   └── pdfParser.ts     # PDF text extraction
├── store/
│   └── grantStore.ts    # Zustand state management
├── types/
│   └── index.ts         # TypeScript types
├── App.tsx              # Main app component
├── main.tsx             # Entry point
└── style.css            # Global styles
```

## 🎨 Key Components

### FileUpload

- Drag-and-drop PDF interface
- File validation (type, size)
- PDF text extraction with pdfjs-dist

### Analysis

- Automatic grant analysis on mount
- Displays requirements, sections, criteria
- OpenAI GPT-4 integration

### Questionnaire

- Dynamic form generation from AI questions
- Progress tracking with visual indicators
- Form validation with react-hook-form
- Multiple question types support

### DraftPreview

- Markdown rendering with syntax highlighting
- Copy to clipboard functionality
- Download as Markdown file
- Regeneration capability

## 🔧 Configuration

### OpenAI Model

Edit `src/services/openai.ts` to change models:

```typescript
model: "gpt-4o"; // or 'gpt-3.5-turbo' for lower cost
```

### PDF Size Limit

Edit `src/services/pdfParser.ts`:

```typescript
const maxSize = 10 * 1024 * 1024; // 10MB
```

### Tailwind Theme

Edit `tailwind.config.js` and `src/style.css` for custom colors

## 💡 Tips for Best Results

1. **Upload Quality Documents**: Ensure PDFs have clear, extractable text (not scanned images)
2. **Complete Answers**: Provide detailed responses to questions for better drafts
3. **Review & Edit**: Use generated drafts as starting points, not final submissions
4. **Save API Costs**: Use gpt-3.5-turbo for testing, gpt-4o for final drafts

## 🐛 Known Limitations

- **Client-side only**: No backend, API key exposed in browser
- **PDF only**: Currently supports PDF files only (no DOCX or TXT)
- **No user accounts**: All data stored in browser localStorage
- **Token limits**: Very long grant documents may exceed OpenAI token limits

## 🚧 Future Enhancements

- [ ] Backend API to secure OpenAI key
- [ ] Support for DOCX and TXT documents
- [ ] Multiple grant templates
- [ ] Save multiple draft versions
- [ ] Export as PDF and Word documents
- [ ] User authentication and cloud storage
- [ ] Collaborative editing
- [ ] Grant submission tracking

## 📄 License

MIT License - feel free to use this for your projects!

## 🤝 Contributing

This is a POC project. Feel free to fork and extend!

## ⚠️ Disclaimer

This tool generates first drafts using AI. Always review, fact-check, and customize the output before submitting grant applications. The quality of output depends on the input documents and answers provided.

---

**Built with ❤️ using React, TypeScript, Tailwind CSS, and OpenAI GPT-4**
