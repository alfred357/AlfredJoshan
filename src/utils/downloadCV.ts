import cvAssetUrl from '../assets/images/Alfred_Joshan_Richard_CV.pdf';

export function downloadCVPdf(): void {
  const link = document.createElement('a');
  link.href = cvAssetUrl;
  link.download = 'Alfred_Joshan_Richard_CV.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
