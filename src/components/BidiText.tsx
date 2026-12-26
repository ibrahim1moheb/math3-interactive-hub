import type { ReactNode } from 'react';

/**
 * يعزل تلقائياً النطاقات الزمنية (2016–17)، الفترات ([0, π])، والتعبيرات الرياضية
 * اللاتينية داخل النص العربي (RTL) باستخدام dir="ltr" + unicode-bidi: isolate
 * حتى لا تنعكس الأقواس أو الإشارات أو الترتيب بصرياً.
 */
const LTR_TOKEN_RE =
  /(\d{4}[–-]\d{2,4}|\[\s*[-−]?[0-9πa-zA-Z]+\s*,\s*[-−]?[0-9πa-zA-Z]+\s*\]|f\(x\)\s*=\s*[a-zA-Z0-9²³^()]+|aⁿ\s*cos\(nπ\/2\)|[a-zA-Z0-9]+²\s*[+-]\s*[0-9a-zA-Z]+\s*[+-]\s*[0-9]+|\([a-zA-Z0-9\s+\-−*/^²³⁴⁵⁶ⁿⁱˢᵗᵃᵇˣᵏᶻ⁻⁺₀₁₂₃₄₅ₙ]+(?:\([^)]*\))?[a-zA-Z0-9\s+\-−*/^²³⁴⁵⁶ⁿⁱˢᵗᵃᵇˣᵏᶻ⁻⁺₀₁₂₃₄₅ₙ]*\)(?:²|³|ⁿ|⁻ⁿ)?(?:\s*[+-]\s*[0-9a-zA-Z]+)?|(?:[a-zA-Z0-9]+(?:[²³⁴⁵⁶ⁿˢᵗᵃᵇˣᵏᶻ⁻⁺₀₁₂₃₄₅ₙ]+)?\s*\/\s*[a-zA-Z0-9²³⁴⁵⁶ⁿᶻ⁻⁺()+\-−\s]+))/g;

export function BidiText({ text }: { text: string }): ReactNode {
  if (!text) return null;
  const parts = text.split(LTR_TOKEN_RE);
  return parts.map((part, idx) => {
    // Only isolate chunks that contain ASCII letters, digits, math ops, or π (never pure Arabic)
    const shouldIsolate =
      idx % 2 === 1 &&
      !/[\u0600-\u06FF]/.test(part) &&
      /[A-Za-z0-9π]/.test(part);
    if (shouldIsolate) {
      return (
        <span key={idx} dir="ltr" className="math-ltr inline-block whitespace-nowrap">
          {part}
        </span>
      );
    }
    return part;
  });
}
