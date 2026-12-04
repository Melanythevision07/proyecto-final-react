/**
 * Presenta las credenciales disponibles o en progreso, y abre una vista
 * previa de la credencial seleccionada. Lee `certificationsData` y
 * `currentUser` desde `mockData.js`; useState controla `downloadedCode` y
 * `previewCert`. La acción se representa visualmente y no genera un archivo.
 *
 * @returns {JSX.Element} Catálogo de certificados y vista previa.
 */
import React, { useState } from 'react';
import { Award, Download, CheckCircle, X, ShieldCheck } from 'lucide-react';
import { certificationsData, currentUser } from '../data/mockData';
import BrandLogo from '../components/BrandLogo';

export default function Certificaciones() {
  const [downloadedCode, setDownloadedCode] = useState(null);
  const [previewCert, setPreviewCert] = useState(null);

  const handleDownload = (cert) => {
    setDownloadedCode(cert.code);
    setPreviewCert(cert);
  };

  return (
    <div className="space-y-6">
      {downloadedCode && (
        <div className="bg-surface border border-marigold text-anthracite px-4 py-3.5 rounded-2xl text-sm flex items-center gap-2.5 shadow-ea-sm">
          <CheckCircle className="w-5 h-5 text-marigold shrink-0" />
          <span>
            Credencial verificable con código <span className="font-mono font-bold">{downloadedCode}</span> lista para compartir.
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {certificationsData.map((cert) => (
          <article key={cert.id} className="ea-card ea-card-hover p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-anthracite text-marigold flex items-center justify-center">
                  <Award className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-nav bg-smoke px-2.5 py-1 rounded-lg">
                  {cert.category}
                </span>
              </div>

              <span className="text-xs font-mono text-slate-nav">{cert.code}</span>
              <h3 className="text-base font-extrabold text-anthracite mt-1 leading-snug">{cert.title}</h3>
              <div className="mt-3 space-y-1 text-xs text-slate-nav">
                <p>Duración acreditada: <span className="font-semibold text-anthracite">{cert.hours} horas</span></p>
                <p>Emisión: <span className="font-semibold text-anthracite">{cert.issueDate}</span></p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-silver/50">
              {cert.status === 'Disponible' ? (
                <button
                  onClick={() => handleDownload(cert)}
                  className="ea-btn-primary w-full text-xs py-2.5 rounded-xl flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" /> Ver y Descargar Certificado
                </button>
              ) : (
                <span className="block text-center text-xs font-bold text-anthracite bg-smoke border border-silver/60 py-2.5 rounded-xl">
                  {cert.status}
                </span>
              )}
            </div>
          </article>
        ))}
      </div>

      {previewCert && (
        <div className="fixed inset-0 bg-anthracite/65 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="ea-card max-w-xl w-full p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between">
              <BrandLogo variant="light" />
              <button
                onClick={() => setPreviewCert(null)}
                className="p-1.5 rounded-lg text-slate-nav hover:bg-smoke"
                aria-label="Cerrar vista previa"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-2xl bg-smoke border-2 border-silver p-6 sm:p-8 text-center space-y-3">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-slate-nav">
                <ShieldCheck className="w-4 h-4 text-marigold" /> Certificado Digital Verificable
              </div>
              <p className="text-xs text-slate-nav">Se otorga la presente credencial a</p>
              <h4 className="text-2xl font-extrabold text-anthracite">{currentUser.name}</h4>
              <p className="text-xs text-slate-nav">por completar satisfactoriamente el programa</p>
              <p className="text-lg font-extrabold text-anthracite">{previewCert.title}</p>
              <div className="pt-3 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-nav">
                <span>Intensidad: <strong className="text-anthracite">{previewCert.hours}h</strong></span>
                <span>Fecha: <strong className="text-anthracite">{previewCert.issueDate}</strong></span>
                <span>Código: <strong className="font-mono text-anthracite">{previewCert.code}</strong></span>
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <button onClick={() => setPreviewCert(null)} className="ea-btn-secondary px-4 py-2 rounded-xl text-sm">
                Cerrar
              </button>
              <button onClick={() => setPreviewCert(null)} className="ea-btn-primary px-5 py-2 rounded-xl text-sm">
                Listo
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
