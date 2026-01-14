import { X } from 'lucide-react';

interface InvestorRelationsModalProps {
  isOpen: boolean;
  onAgree: () => void;
  onDisagree: () => void;
}

export function InvestorRelationsModal({
  isOpen,
  onAgree,
  onDisagree,
}: InvestorRelationsModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">
            Investor Relations Information
          </h2>
          <button
            onClick={onDisagree}
            className="text-gray-500 hover:text-gray-700"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Directors, Agents And Advisers
            </h3>

            <div className="space-y-4">
              <div>
                <h4 className="font-bold text-gray-900">Director</h4>
                <ul className="text-gray-700 space-y-1 mt-2">
                  <li>Abd Hadi ("Hadi") bin Abd Majid (Non-Executive Chairman)</li>
                  <li>Robert Logan Pincock (Chief Executive Officer)</li>
                  <li>Maurice ("Malcolm") James Malcolm Groat (Non-Executive Director)</li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-gray-900">Registered Office</h4>
                <p className="text-gray-700 mt-2">
                  28 Esplanade<br />
                  St Helier<br />
                  Jersey JE4 8SD
                </p>
              </div>

              <div>
                <h4 className="font-bold text-gray-900">Head Office and Business Address</h4>
                <p className="text-gray-700 mt-2">
                  No.9A, 1st Floor<br />
                  Jalan SS15/2A, Subang Jaya<br />
                  47500 Selangor Darul Ehsan<br />
                  Malaysia
                </p>
              </div>

              <div>
                <h4 className="font-bold text-gray-900">Telephone</h4>
                <p className="text-gray-700 mt-2">+603 5632 0878</p>
              </div>

              <div>
                <h4 className="font-bold text-gray-900">Company Website</h4>
                <p className="text-gray-700 mt-2">www.davictus.com</p>
              </div>

              <div>
                <h4 className="font-bold text-gray-900">Company Secretary</h4>
                <p className="text-gray-700 mt-2">
                  JTC (Jersey) Limited<br />
                  28 Esplanade<br />
                  St Helier<br />
                  Jersey JE2 3QA
                </p>
              </div>

              <div>
                <h4 className="font-bold text-gray-900">Broker</h4>
                <p className="text-gray-700 mt-2">
                  Optiva Securities Limited<br />
                  49 Berkeley Square<br />
                  Mayfair<br />
                  London W1J 5AZ
                </p>
              </div>

              <div>
                <h4 className="font-bold text-gray-900">Legal Advisers to the Company – English Law</h4>
                <p className="text-gray-700 mt-2">
                  Bird & Bird LLP<br />
                  12 New Fetter Lane<br />
                  London EC4A 1JP
                </p>
              </div>

              <div>
                <h4 className="font-bold text-gray-900">Legal Advisers to the Company – Jersey Law</h4>
                <p className="text-gray-700 mt-2">
                  Collas Crill (Singapore) Pte Limited<br />
                  3 Church Street<br />
                  Level 8 Samsung Hub<br />
                  Singapore 049483
                </p>
              </div>

              <div>
                <h4 className="font-bold text-gray-900">Auditors and Reporting Accountants</h4>
                <p className="text-gray-700 mt-2">
                  PKF Littlejohn LLP<br />
                  15 Westferry Circus<br />
                  London, E14 4HD<br />
                  United Kingdom
                </p>
              </div>

              <div>
                <h4 className="font-bold text-gray-900">Registrars</h4>
                <p className="text-gray-700 mt-2">
                  Computershare Investor Services (Jersey) Limited<br />
                  Queensway House<br />
                  Hilgrove Street<br />
                  St Helier<br />
                  Jersey JE1 1ES
                </p>
              </div>

              <div>
                <h4 className="font-bold text-gray-900">Principal Banker</h4>
                <p className="text-gray-700 mt-2">
                  Standard Bank Jersey Limited<br />
                  Standard Bank House<br />
                  PO Box 583<br />
                  47-49 La Motte Street<br />
                  St. Helier<br />
                  Jersey JE4 8XR
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 p-6 flex gap-4 justify-end">
          <button
            onClick={onDisagree}
            className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Disagree
          </button>
          <button
            onClick={onAgree}
            className="px-6 py-2 bg-blue-900 text-white rounded-md hover:bg-blue-800 transition-colors"
          >
            Agree
          </button>
        </div>
      </div>
    </div>
  );
}
