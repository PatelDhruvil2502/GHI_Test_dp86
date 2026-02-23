import { NextResponse } from 'next/server';
import type { FileItem } from '@/lib/types';

// Mock file data (mirrors Flask app structure)
const MOCK_FILES: FileItem[] = [
  { id: 1, name: 'research_paper.pdf', size: '2.3 MB', date: '2024-01-15', user_name: 'Test User' },
  { id: 2, name: 'data_analysis.csv', size: '1.1 MB', date: '2024-01-20', user_name: 'Test User' },
  { id: 3, name: 'presentation.pptx', size: '5.2 MB', date: '2024-02-01', user_name: 'Test User' },
];

export async function GET() {
  try {
    // Simulate network delay for loading state
    await new Promise((resolve) => setTimeout(resolve, 500));

    return NextResponse.json(MOCK_FILES);
  } catch (error) {
    console.error('Failed to fetch files:', error);
    return NextResponse.json(
      { error: 'Failed to fetch files' },
      { status: 500 }
    );
  }
}
