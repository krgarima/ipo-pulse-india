import React from 'react';
import { FileText, Download, AlertCircle } from 'lucide-react';
import { IPODocuments } from '../types';

interface IPODocumentsSectionProps {
  documents?: IPODocuments;
}

const IPODocumentsSection: React.FC<IPODocumentsSectionProps> = ({ documents }) => {
  const documentsList = [
    {
      key: 'drhp' as keyof IPODocuments,
      title: 'DRHP',
      fullName: 'Draft Red Herring Prospectus',
      description: 'Initial draft prospectus filed with SEBI',
      iconColor: 'text-accent',
      bgColor: 'bg-accent/5',
      borderColor: 'border-accent/20',
    },
    {
      key: 'rhp' as keyof IPODocuments,
      title: 'RHP',
      fullName: 'Red Herring Prospectus',
      description: 'Final prospectus with all details except pricing',
      iconColor: 'text-link',
      bgColor: 'bg-link/5',
      borderColor: 'border-link/20',
    },
    {
      key: 'anchor' as keyof IPODocuments,
      title: 'Anchor',
      fullName: 'Anchor Investor Details',
      description: 'Allocation details for anchor investors',
      iconColor: 'text-teal',
      bgColor: 'bg-teal/5',
      borderColor: 'border-teal/20',
    },
  ];

  return (
    <div className="bg-white rounded-xl border border-border shadow-sm p-5 hover:shadow-md transition-shadow duration-200">
      <h3 className="font-bold text-s45-dark font-serif text-lg mb-6 flex items-center gap-2">
        <FileText size={18} className="text-s45-teal" />
        IPO Documents
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {documentsList.map((doc) => {
          const documentUrl = documents?.[doc.key];
          const isAvailable = !!documentUrl && documentUrl !== '#';

          return (
            <div
              key={doc.key}
              className={`p-3 rounded-lg border transition-all ${
                isAvailable
                  ? `${doc.bgColor} ${doc.borderColor} hover:shadow-sm hover:bg-accent/10`
                  : 'bg-off-white border-border'
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`h-8 w-8 rounded-md flex items-center justify-center flex-shrink-0 ${
                    isAvailable ? doc.bgColor : 'bg-gray-100'
                  }`}
                >
                  <FileText
                    size={16}
                    className={isAvailable ? doc.iconColor : 'text-gray-400'}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-dark text-sm mb-1 leading-tight">
                    {doc.title}
                  </h4>
                  <p className="text-xs text-gray-600 mb-2 leading-tight">{doc.description}</p>
                  {isAvailable ? (
                    <a
                      href={documentUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-1 text-xs font-medium ${doc.iconColor} hover:underline transition-colors`}
                    >
                      <Download size={12} />
                      Download
                    </a>
                  ) : (
                    <div className="inline-flex items-center gap-1 text-xs text-gray-400">
                      <AlertCircle size={12} />
                      Not Available
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 p-3 bg-link/5 border border-link/20 rounded-lg">
        <p className="text-xs text-link leading-relaxed">
          <span className="font-medium">Note:</span> These documents contain detailed information
          about the company's financials, business operations, risks, and use of proceeds.
        </p>
      </div>
    </div>
  );
};

export default IPODocumentsSection;
