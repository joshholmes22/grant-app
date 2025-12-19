# Quick Start Guide - First Draft Solutions

## Step-by-Step Tutorial

### 1. Get Your OpenAI API Key

1. Visit [OpenAI Platform](https://platform.openai.com/api-keys)
2. Sign in or create an account
3. Click **"Create new secret key"**
4. Give it a name (e.g., "Grant App")
5. Copy the key (starts with `sk-...`)
6. ⚠️ **Save it somewhere safe** - you can't view it again!

### 2. Launch the App

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Configure API Key

When the app opens, you'll see the API Key settings:

1. Paste your OpenAI API key
2. Click **"Save API Key"**
3. Wait for validation ✅

### 4. Upload a Grant Document

**Need a sample PDF?**

- Create a simple grant document in Word/Google Docs
- Include sections like: Eligibility, Requirements, Evaluation Criteria, Deadline
- Export as PDF
- Or use any real grant document you have

**Upload:**

1. Click the upload area or drag & drop your PDF
2. Wait for text extraction (5-10 seconds)
3. Click **"Continue to Analysis"**

### 5. Review AI Analysis

The app will automatically:

- Analyze your grant document (30-60 seconds)
- Extract key information:
  - Grant title and description
  - Required sections
  - Evaluation criteria
  - Deadlines

Review the analysis and click **"Answer Questions"**

### 6. Answer Tailored Questions

- Answer 5-10 questions generated specifically for your grant
- Progress is saved automatically
- Click **"Next Question"** to continue
- Click **"Previous"** to go back
- Final question: click **"Generate Draft"**

### 7. Review Your Draft

The AI will generate a professional grant proposal (1-2 minutes):

- View the formatted draft
- Click **"Copy"** to copy to clipboard
- Click **"Download"** to save as Markdown
- Click **"Regenerate Draft"** if you want to try again

## Tips for Best Results

### Upload Quality Documents

✅ DO: Use PDFs with clear, selectable text
❌ DON'T: Upload scanned images or low-quality PDFs

### Provide Detailed Answers

✅ DO: Write 2-3 sentences minimum for text questions
❌ DON'T: Give one-word answers

### Review and Edit

✅ DO: Use the draft as a starting point
❌ DON'T: Submit without reviewing and customizing

## Example Grant Document Structure

If you want to test with a sample grant, create a PDF with this structure:

```
Community Innovation Grant

Description:
This grant supports innovative projects that benefit the local community.
Funding range: $5,000 - $25,000

Eligibility:
- Non-profit organizations
- 501(c)(3) status
- Operating for at least 2 years

Requirements:
1. Project description (2-3 pages)
2. Budget breakdown
3. Timeline and milestones
4. Community impact assessment
5. Organization background

Evaluation Criteria:
- Innovation and creativity (30%)
- Community impact (30%)
- Feasibility and timeline (20%)
- Budget justification (20%)

Deadline: March 31, 2024
```

## Troubleshooting

### "Failed to extract text from PDF"

- Ensure your PDF has selectable text (not a scanned image)
- Try a different PDF
- Check file size (must be under 10MB)

### "Failed to analyze grant document"

- Check your OpenAI API key is valid
- Ensure you have available credits in your OpenAI account
- Try a shorter document (token limits apply)

### "Invalid API key"

- Double-check you copied the full key (starts with `sk-`)
- Generate a new key from OpenAI platform
- Ensure your OpenAI account has credits

### App is slow

- Analysis takes 30-60 seconds (normal)
- Draft generation takes 1-2 minutes (normal)
- Longer documents take more time

## Cost Estimate

Using OpenAI GPT-4o:

- Analysis: ~$0.10-0.30 per document
- Draft generation: ~$0.20-0.50 per draft
- **Total per grant**: ~$0.30-0.80

Using GPT-3.5-turbo (cheaper):

- Edit `src/services/openai.ts` and change model to `gpt-3.5-turbo`
- **Total per grant**: ~$0.05-0.15

## Data Privacy

- All data stored locally in your browser
- No data sent to any server except OpenAI
- Clear browser data to remove all stored information
- API key stored in localStorage (not secure for production)

## Next Steps

After generating your first draft:

1. Copy the draft to your word processor
2. Review and customize for your specific situation
3. Add organization-specific details
4. Proofread for grammar and clarity
5. Get feedback from colleagues
6. Submit your polished application!

---

**Need Help?** Check the [README.md](./README.md) for more details.
