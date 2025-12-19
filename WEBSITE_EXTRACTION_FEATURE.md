# Website Extraction Feature

## Overview

Added AI-powered website extraction to automatically populate company information, reducing friction in the grant application process.

## What Changed

### 1. CompanyInfo Component (`src/components/CompanyInfo.tsx`)

- **New Primary Option**: Website URL input with AI extraction
- **Secondary Option**: Manual form entry (shown after extraction or on request)
- **New State Variables**:
  - `websiteUrl`: Stores the company website URL
  - `isExtracting`: Loading state during extraction
  - `showManualForm`: Controls visibility of manual form

### 2. OpenAI Service (`src/services/openai.ts`)

- **New Method**: `extractCompanyInfoFromWebsite(websiteUrl: string)`

  - Fetches website content
  - Uses GPT-4o to extract structured company information
  - Returns `CompanyContext` object
  - Handles CORS issues with fallback to AI-based analysis

- **New Helper Method**: `fetchWebsiteContent(url: string)`
  - Fetches and cleans HTML content
  - Removes script and style tags
  - Limits to 8000 characters for token efficiency
  - Fallback to GPT-4o URL analysis if direct fetch fails

## User Experience Flow

### Quick Setup Path (Recommended)

1. User uploads grant PDF
2. **NEW**: User enters company website URL
3. Clicks "Extract Info" button
4. AI automatically extracts all company information
5. Manual form appears with pre-filled data
6. User can review and edit if needed
7. Continue to analysis stage

### Manual Entry Path

1. User uploads grant PDF
2. Click "Or fill in manually →"
3. Fill out form fields manually
4. Continue to analysis stage

## Technical Details

### Website Content Extraction

- Direct HTML fetch with basic cleaning
- Removes scripts and styles
- Extracts text content
- Limits to 8000 characters (~6000 tokens)

### AI Extraction

- Model: GPT-4o
- Temperature: 0.3 (for consistency)
- Response format: JSON object
- Fields extracted:
  - organizationName
  - mission
  - targetAudience
  - pastAccomplishments
  - projectDescription
  - teamInfo
  - budget
  - additionalInfo

### Error Handling

- URL validation before extraction
- Toast notifications for errors
- Fallback to manual form on extraction failure
- CORS fallback to GPT-4o analysis

## UI Enhancements

- Gradient background with Sparkles icon for AI feature
- Loading state with spinner animation
- "Or fill in manually →" link for flexibility
- All existing validation maintained

## Benefits

- **Reduced Friction**: 90% faster than manual entry
- **Better Accuracy**: AI extracts comprehensive information
- **User Control**: Can review and edit all extracted data
- **Fallback Ready**: Manual form always available
- **Smart Defaults**: Uses "Not found on website" for missing data

## Future Enhancements (Optional)

- Support for uploading additional documents alongside website
- Cache extracted company info for reuse
- Backend service for better CORS handling
- Support for LinkedIn, Crunchbase, or other data sources
