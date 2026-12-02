import React from 'react';
import { Question } from '../types';

interface QuestionVisualProps {
  question: Pick<Question, 'imageUrl' | 'imageAlt' | 'imageCaption' | 'diagramType'>;
  compact?: boolean;
}

export const QuestionVisual: React.FC<QuestionVisualProps> = ({ question, compact = false }) => {
  const { imageUrl, imageAlt, imageCaption, diagramType } = question;

  if (!imageUrl && !diagramType) return null;

  return (
    <div className={`${compact ? 'my-2.5' : 'mb-5'} rounded-2xl border border-slate-200 bg-slate-50/70 p-3 sm:p-4 overflow-hidden`}>
      {imageUrl && (
        <div className="flex flex-col items-center">
          <img
            src={imageUrl}
            alt={imageAlt || imageCaption || 'Ilustrasi pendukung soal matematika'}
            referrerPolicy="no-referrer"
            className={`w-full ${
              compact ? 'max-w-sm max-h-48' : 'max-w-md max-h-72'
            } object-cover rounded-xl border border-slate-200 shadow-2xs bg-white`}
          />
          {imageCaption && (
            <p className="mt-2 text-[11px] sm:text-xs font-medium text-slate-600 text-center italic">
              {imageCaption}
            </p>
          )}
        </div>
      )}

      {diagramType === 'place_value' && (
        <div className="flex flex-col items-center">
          <div className="w-full max-w-lg bg-white rounded-xl border border-slate-200 p-3 sm:p-4 shadow-2xs">
            <div className="text-center text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2.5">
              Papan Nilai Tempat Bilangan 749.265
            </div>
            <svg
              viewBox="0 0 600 130"
              className="w-full h-auto"
              role="img"
              aria-label="Papan nilai tempat bilangan 749.265 dengan angka 4 disorot"
            >
              {[
                { label: 'Ratus Ribuan', digit: '7', bg: '#eff6ff', border: '#93c5fd', text: '#1e3a8a', highlight: false },
                { label: 'Puluh Ribuan', digit: '4', bg: '#fef3c7', border: '#f59e0b', text: '#92400e', highlight: true },
                { label: 'Ribuan', digit: '9', bg: '#eff6ff', border: '#93c5fd', text: '#1e3a8a', highlight: false },
                { label: 'Ratusan', digit: '2', bg: '#f0fdf4', border: '#86efac', text: '#166534', highlight: false },
                { label: 'Puluhan', digit: '6', bg: '#f0fdf4', border: '#86efac', text: '#166534', highlight: false },
                { label: 'Satuan', digit: '5', bg: '#f0fdf4', border: '#86efac', text: '#166534', highlight: false },
              ].map((col, idx) => {
                const x = 8 + idx * 98;
                return (
                  <g key={col.label}>
                    <rect
                      x={x}
                      y={10}
                      width={90}
                      height={108}
                      rx={12}
                      fill={col.bg}
                      stroke={col.border}
                      strokeWidth={col.highlight ? 3 : 1.5}
                    />
                    <text
                      x={x + 45}
                      y={32}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill={col.highlight ? '#b45309' : '#475569'}
                    >
                      {col.label}
                    </text>
                    <line
                      x1={x + 12}
                      y1={42}
                      x2={x + 78}
                      y2={42}
                      stroke={col.border}
                      strokeWidth="1"
                    />
                    {col.highlight && (
                      <circle cx={x + 45} cy={78} r={24} fill="#fde68a" stroke="#d97706" strokeWidth="2" />
                    )}
                    <text
                      x={x + 45}
                      y={89}
                      textAnchor="middle"
                      fontSize="32"
                      fontWeight="800"
                      fill={col.text}
                    >
                      {col.digit}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
          {imageCaption && (
            <p className="mt-2 text-[11px] sm:text-xs font-medium text-slate-600 text-center italic">
              {imageCaption}
            </p>
          )}
        </div>
      )}

      {diagramType === 'number_cards' && (
        <div className="flex flex-col items-center">
          <div className="w-full max-w-lg bg-white rounded-xl border border-slate-200 p-3 sm:p-4 shadow-2xs">
            <div className="text-center text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2.5">
              Enam Kartu Angka Acak
            </div>
            <svg
              viewBox="0 0 540 104"
              className="w-full h-auto"
              role="img"
              aria-label="Enam kartu angka bertuliskan 4, 0, 8, 5, 1, dan 9"
            >
              {[
                { digit: '4', fill: '#dbeafe', stroke: '#3b82f6', text: '#1d4ed8' },
                { digit: '0', fill: '#fce7f3', stroke: '#ec4899', text: '#be185d' },
                { digit: '8', fill: '#dcfce7', stroke: '#22c55e', text: '#15803d' },
                { digit: '5', fill: '#fef3c7', stroke: '#f59e0b', text: '#b45309' },
                { digit: '1', fill: '#ede9fe', stroke: '#8b5cf6', text: '#6d28d9' },
                { digit: '9', fill: '#ffedd5', stroke: '#f97316', text: '#c2410c' },
              ].map((card, idx) => {
                const x = 12 + idx * 88;
                return (
                  <g key={card.digit}>
                    <rect
                      x={x}
                      y={10}
                      width={74}
                      height={84}
                      rx={14}
                      fill={card.fill}
                      stroke={card.stroke}
                      strokeWidth="2.5"
                    />
                    <rect
                      x={x + 6}
                      y={16}
                      width={62}
                      height={72}
                      rx={10}
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth="1.5"
                      strokeDasharray="4 3"
                    />
                    <text
                      x={x + 37}
                      y={64}
                      textAnchor="middle"
                      fontSize="36"
                      fontWeight="900"
                      fill={card.text}
                    >
                      {card.digit}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
          {imageCaption && (
            <p className="mt-2 text-[11px] sm:text-xs font-medium text-slate-600 text-center italic">
              {imageCaption}
            </p>
          )}
        </div>
      )}

      {diagramType === 'table_produksi' && (
        <div className="flex flex-col items-center">
          <div className="w-full max-w-md bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs">
            <div className="bg-blue-700 text-white text-center py-2 px-3 text-xs font-bold">
              Data Jumlah Pengunjung Pameran Pendidikan
            </div>
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="bg-blue-50 text-blue-900 border-b border-slate-200">
                  <th className="py-2 px-3 text-left font-bold">Bulan</th>
                  <th className="py-2 px-3 text-right font-bold">Jumlah Pengunjung</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-800">
                <tr>
                  <td className="py-2 px-3 font-medium">Januari</td>
                  <td className="py-2 px-3 text-right font-mono font-bold">215.400 orang</td>
                </tr>
                <tr className="bg-slate-50/60">
                  <td className="py-2 px-3 font-medium">Februari</td>
                  <td className="py-2 px-3 text-right font-mono font-bold">189.650 orang</td>
                </tr>
                <tr>
                  <td className="py-2 px-3 font-medium">Maret</td>
                  <td className="py-2 px-3 text-right font-mono font-bold">242.800 orang</td>
                </tr>
                <tr className="bg-slate-50/60">
                  <td className="py-2 px-3 font-medium">April</td>
                  <td className="py-2 px-3 text-right font-mono font-bold">198.150 orang</td>
                </tr>
              </tbody>
            </table>
          </div>
          {imageCaption && (
            <p className="mt-2 text-[11px] sm:text-xs font-medium text-slate-600 text-center italic">
              {imageCaption}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
