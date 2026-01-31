
export interface ExampleWord {
  word: string;
  reading: string;
  meaning: string;
}

export interface KanjiData {
  kanji: string;
  meaning: string;
  onyomi: string[];
  kunyomi: string[];
  stroke_count: number;
  jlpt_level: string;
  radical: string;
  example_words: ExampleWord[];
  stroke_order_diagram_url?: string;
  confidence?: number;
}

export interface RecognitionResult {
  detected_kanji: KanjiData[];
  raw_image?: string;
  timestamp: number;
}

export interface AppState {
  history: RecognitionResult[];
  activeResult: RecognitionResult | null;
  isScanning: boolean;
  error: string | null;
}
