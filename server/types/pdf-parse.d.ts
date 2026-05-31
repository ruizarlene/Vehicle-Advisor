declare module 'pdf-parse' {
  interface PDFInfo {
    numpages: number;
    numrender: number;
    info: Record<string, unknown>;
    metadata: Record<string, unknown> | null;
    version: string;
    text: string;
  }

  interface PDFDataBuffer {
    data: Buffer;
  }

  function pdf(data: PDFDataBuffer | string | Buffer): Promise<PDFInfo>;
  export default pdf;
}
