import { ArrowLeft } from 'lucide-react';

interface InvestorRelationsPageProps {
  onBack: () => void;
}

export function InvestorRelationsPage({ onBack }: InvestorRelationsPageProps) {
  const financialData = [
    { year: 2025, date: '31 Dec 2025', document: 'Restoration of Listing and Trading', pdfUrl: 'https://www.davictus.co.uk/uploads/files/2025/251231_RNS_Restoration_of_Trading_DVT.pdf' },
    { year: 2025, date: '25 Dec 2025', document: 'Unaudited Interim Financial Statement Ended 30 June 2025', pdfUrl: 'https://www.davictus.co.uk/uploads/files/2025/251224_Davictus_Plc_Interim_Ending_30June2025.pdf' },
    { year: 2025, date: '23 Dec 2025', document: 'Annual Report Year Ended 31 December 2024', pdfUrl: 'https://www.davictus.co.uk/uploads/files/2025/Davictus_Plc_FS_2024_Final_DVT_23.12_clean_signed_-_PKF[8066158].pdf' },
    { year: 2025, date: '30 Apr 2025', document: 'Delay in publication of accounts and temporary suspension of trading', pdfUrl: 'https://www.davictus.co.uk/uploads/files/2025/250429%20RNS%20DVT%20suspension.pdf' },
    { year: 2024, date: '16 Aug 2024', document: 'Result of AGM', pdfUrl: 'https://www.davictus.co.uk/uploads/files/2024/240816-DVPL-RNS-ResultAGM2024.pdf' },
    { year: 2024, date: '25 Sep 2024', document: 'Unaudited Interim Financial Statements Ended 30 June 2024', pdfUrl: 'https://www.davictus.co.uk/uploads/files/2024/240925%20DVT%20Interim%20RNS.pdf' },
    { year: 2024, date: '09 Jul 2024', document: 'Notice of AGM 2024', items: [
      { title: 'Notice of AGM', pdfUrl: 'https://www.davictus.co.uk/uploads/files/2024/240816%20DVTPLC-%202024%20Notice%20of%20AGM%20Final.pdf' },
      { title: 'Proxy form', pdfUrl: 'https://www.davictus.co.uk/uploads/files/2024/240816%20DVTPLC-%202024%20AGM%20Proxy%20Form_final%20(1).pdf' },
      { title: 'AGM E-Communication', pdfUrl: 'https://www.davictus.co.uk/uploads/files/2024/240816%20DVTPLC-%202024%20AGM%20E-Communication_final.pdf' }
    ] },
    { year: 2024, date: '30 Apr 2024', document: 'Audited Annual Results to 31 December 2023', pdfUrl: 'https://www.davictus.co.uk/uploads/files/2024/Davictus%20Plc%20FS%202023%20v30.4.24%20final_signed.pdf' },
    { year: 2024, date: '07 Feb 2024', document: 'Appointment of New Auditor', pdfUrl: 'https://www.davictus.co.uk/uploads/files/2024/240207%20DVT%20Appointment%20of%20auditor.pdf' },
    { year: 2023, date: '04 Sep 2023', document: 'Unaudited Interim Financial Statements Ended 30 June 2023', pdfUrl: 'https://www.davictus.co.uk/uploads/files/2023/Davictus%20PLC%20-%20Condensed%20Consolidated%20Unaudited%20Interim%2030.06.2023%20-%206th%20draft%20(003).pdf' },
    { year: 2023, date: '09 Aug 2023', document: 'Result of AGM 2023', pdfUrl: 'https://www.davictus.co.uk/uploads/files/2023/230809%20-DVPL-RNS-Result-agm-2023.pdf' },
    { year: 2023, date: '23 Jun 2023', document: 'Notice of AGM 2023',  items: [
      { title: 'Notice of AGM', pdfUrl: 'http://www.davictus.co.uk/uploads/files/2023/230623%20DVTPLC%20-%202023%20AGM%20Notice%20Final.pdf' },
      { title: 'Proxy form', pdfUrl: 'http://www.davictus.co.uk/uploads/files/2023/230623%20DVTPLC-%202023%20AGM%20Proxy%20Form_final.pdf' },
      { title: 'E-Communication Letter', pdfUrl: 'http://www.davictus.co.uk/uploads/files/2023/230623%20DVTPLC%20-%202023AGM%20E-Communication%20letter%20final.pdf' }
    ]},
    { year: 2023, date: '27 Apr 2023', document: 'Audited Annual Results to 31 December 2022', pdfUrl: 'http://www.davictus.co.uk/uploads/files/2023/daVictus%20Plc%2031%20December%202022%20signed%20financial%20statements.pdf' },
    { year: 2022, date: '27 Sep 2022', document: 'Result of AGM 2022', pdfUrl: 'http://www.davictus.co.uk/uploads/files/2022/220927%20DVPL%20RNS%20Result%20of%20agm%202022.pdf' },
    { year: 2022, date: '15 Sep 2022', document: 'Unaudited Interim Financial Statements Ended 30 June 2022', pdfUrl: 'http://www.davictus.co.uk/uploads/files/2022/Condensed%20Consolidated%20Interim%2030June%202022.pdf' },
    { year: 2022, date: '05 Sep 2022', document: 'Notice of AGM 2022', items: [
      { title: 'Notice of AGM', pdfUrl: 'http://www.davictus.co.uk/uploads/files/2022/220905dvt%20-%202022%20AGM%20Notice.pdf' },
      { title: 'Proxy form', pdfUrl: 'http://www.davictus.co.uk/uploads/files/2022/220905dvt%20-%202022%20AGM%20Proxy%20Form.pdf' },
      { title: 'E-Communication Letter', pdfUrl: 'http://www.davictus.co.uk/uploads/files/2022/220905dvt%20-%202022%20AGM%20E-Communication%20letter.pdf' }
    ]},
    { year: 2022, date: '13 May 2022', document: 'Audited Annual Results to 31 December 2021', pdfUrl: 'http://www.davictus.co.uk/uploads/files/220513%20Davictus%20Plc%20-Final%20Draft%20FS%202022.pdf' },
    { year: 2022, date: '21 Feb 2022', document: 'Appointment of Auditor', pdfUrl: '#' },
    { year: 2021, date: '18 Oct 2021', document: 'Half Year Report Ended 30 June 2021', pdfUrl: '#' },
    { year: 2021, date: '23 Sep 2021', document: 'Result of AGM 2021', pdfUrl: '#' },
    { year: 2021, date: '16 Aug 2021', document: 'Notice of AGM 2021', pdfUrl: '#' },
    { year: 2021, date: '29 Jul 2021', document: 'Audited Annual Results to 31 December 2020', pdfUrl: '#' },
    { year: 2021, date: '29 Jun 2021', document: 'Temporary Suspension of Trading', pdfUrl: '#' },
    { year: 2021, date: '21 Jun 2021', document: 'Equity Fundraise', pdfUrl: '#' },
    { year: 2020, date: '30 Sep 2020', document: 'Half year report 2020 Under Investor relation', pdfUrl: '#' },
    { year: 2020, date: '30 Sep 2020', document: 'Result of AGM 2020', pdfUrl: '#' },
    { year: 2020, date: '07 Sep 2020', document: 'Notice of AGM 2020', pdfUrl: '#' },
    { year: 2020, date: '19 Jun 2020', document: 'Davictus PLC - Annual Report 2019', pdfUrl: '#' },
    { year: 2020, date: '21 Feb 2020', document: 'Prospectus - Admission & Trading on London Stock Exchange', pdfUrl: '#' },
    { year: 2019, date: '04 Sep 2019', document: 'Half year report ended 30 June 2019', pdfUrl: '#' },
    { year: 2019, date: '01 Aug 2019', document: 'Result of AGM 2019', pdfUrl: '#' },
    { year: 2019, date: '10 Jul 2019', document: 'Notice of AGM and Proxy form', pdfUrl: '#' },
    { year: 2019, date: '29 Apr 2019', document: 'Davictus PLC - Annual Report 2018', pdfUrl: '#' },
    { year: 2018, date: '22 Nov 2018', document: 'Davictus PLC - Result of AGM 2018', pdfUrl: '#' },
    { year: 2018, date: '22 Oct 2018', document: 'Davictus PLC - 2018 AGM Notice', pdfUrl: '#' },
    { year: 2018, date: '24 Aug 2018', document: 'Half Year Interim Report 2018', pdfUrl: '#' },
    { year: 2018, date: '24 Apr 2018', document: 'Final result for year ended 31 December 2017', pdfUrl: '#' },
    { year: 2018, date: '24 Apr 2018', document: 'Annual Report 2017', pdfUrl: '#' },
    { year: 2017, date: '05 Sep 2017', document: 'Half Year Interim Report 2017', pdfUrl: '#' },
    { year: 2017, date: '13 Jul 2017', document: 'Result of AGM 2017', pdfUrl: '#' },
    { year: 2017, date: '14 Jun 2017', document: 'Notice of AGM 2017', pdfUrl: '#' },
    { year: 2017, date: '14 Jun 2017', document: 'Proxy form 2017', pdfUrl: '#' },
    { year: 2017, date: '07 Jun 2017', document: 'Postponement of AGM announcement', pdfUrl: '#' },
    { year: 2017, date: '11 May 2017', document: 'Davictus PLC - 2017 AGM Notice', pdfUrl: '#' },
    { year: 2017, date: '27 Apr 2017', document: 'Annual Report 2016', pdfUrl: '#' },
    { year: 2017, date: '27 Apr 2017', document: 'Final result for year ended 31 December 2016', pdfUrl: '#' },
    { year: 2017, date: '29 Jan 2017', document: 'Termination of Financial Adviser Agreement', pdfUrl: '#' },
    { year: 2016, date: '21 Sep 2016', document: 'Half-year report 2016', pdfUrl: '#' },
    { year: 2016, date: '08 Jul 2016', document: 'Results of 2016 AGM', pdfUrl: '#' },
    { year: 2016, date: '08 Jul 2016', document: 'Resolutions passed on 2016 AGM', pdfUrl: '#' },
    { year: 2016, date: '10 Jun 2016', document: 'Davictus PLC - 2016 AGM Notice', pdfUrl: '#' },
    { year: 2016, date: '10 Jun 2016', document: 'Final AGM Notice', pdfUrl: '#' },
    { year: 2016, date: '10 Jun 2016', document: 'Draft Articles of Association', pdfUrl: '#' },
    { year: 2016, date: '10 Jun 2016', document: 'Markup of the Articles of Association', pdfUrl: '#' },
    { year: 2016, date: '10 Jun 2016', document: 'Financial Statements', pdfUrl: '#' },
    { year: 2016, date: '10 Jun 2016', document: 'Proxy', pdfUrl: '#' },
    { year: 2016, date: '29 Apr 2016', document: 'Annual Report 2015', pdfUrl: '#' },
    { year: 2016, date: '29 Apr 2016', document: 'Final Results For The Period Ended 31 December 2015', pdfUrl: '#' },
    { year: 2016, date: '29 Jan 2016', document: 'Admission to Trading and First Day of Dealings', pdfUrl: '#' },
    { year: 2016, date: '26 Jan 2016', document: 'Prospectus - daVictus Placing and Admission', pdfUrl: '#' },
  ];
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-blue-900 hover:text-blue-800 mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          Back to Home
        </button>

        <div className="bg-white rounded-lg shadow-md p-8 space-y-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-8">
              Investor Relations
            </h1>
          </div>

          {/* Directors Section */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Directors, Agents And Advisers
            </h2>
            <div className="space-y-8 text-gray-700">
              <div>
                <h3 className="font-bold text-gray-900 mb-3">Directors</h3>
                <ul className="space-y-2 ml-4">
                  <li>• Abd Hadi ("Hadi") bin Abd Majid (Non-Executive Chairman)</li>
                  <li>• Robert Logan Pincock (Chief Executive Officer)</li>
                  <li>• Maurice ("Malcolm") James Malcolm Groat (Non-Executive Director)</li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-gray-900 mb-2">Registered Office</h3>
                <p className="ml-4 whitespace-pre-line">28 Esplanade<br/>St Helier<br/>Jersey JE4 8SD</p>
              </div>

              <div>
                <h3 className="font-bold text-gray-900 mb-2">Head Office and Business Address</h3>
                <p className="ml-4 whitespace-pre-line">No.9A, 1st Floor<br/>Jalan SS15/2A, Subang Jaya<br/>47500 Selangor Darul Ehsan<br/>Malaysia</p>
              </div>

              <div>
                <h3 className="font-bold text-gray-900 mb-2">Telephone Number</h3>
                <p className="ml-4">+603 5632 0878</p>
              </div>

              <div>
                <h3 className="font-bold text-gray-900 mb-2">Company Website</h3>
                <p className="ml-4"><a href="http://www.davictus.com" className="text-blue-600 hover:text-blue-800" target="_blank" rel="noopener noreferrer">www.davictus.com</a></p>
              </div>

              <div>
                <h3 className="font-bold text-gray-900 mb-2">Company Secretary</h3>
                <p className="ml-4 whitespace-pre-line">JTC (Jersey) Limited<br/>28 Esplanade<br/>St Helier<br/>Jersey<br/>JE2 3QA</p>
              </div>

              <div>
                <h3 className="font-bold text-gray-900 mb-2">Broker</h3>
                <p className="ml-4 whitespace-pre-line">Optiva Securities Limited<br/>49 Berkeley Square<br/>Mayfair<br/>London W1J 5AZ</p>
              </div>

              <div>
                <h3 className="font-bold text-gray-900 mb-2">Legal Advisers to the Company – English Law</h3>
                <p className="ml-4 whitespace-pre-line">Bird & Bird LLP<br/>12 New Fetter Lane<br/>London EC4A 1JP</p>
              </div>

              <div>
                <h3 className="font-bold text-gray-900 mb-2">Legal Advisers to the Company – Jersey Law</h3>
                <p className="ml-4 whitespace-pre-line">Collas Crill (Singapore) Pte Limited<br/>3 Church Street<br/>Level 8 Samsung Hub<br/>Singapore 049483</p>
              </div>

              <div>
                <h3 className="font-bold text-gray-900 mb-2">Auditors and Reporting Accountants</h3>
                <p className="ml-4 whitespace-pre-line">PKF Littlejohn LLP<br/>15 Westferry Circus<br/>London, E14 4HD<br/>United Kingdom</p>
              </div>

              <div>
                <h3 className="font-bold text-gray-900 mb-2">Registrars</h3>
                <p className="ml-4 whitespace-pre-line">Computershare Investor Services (Jersey) Limited<br/>Queensway House<br/>Hilgrove Street<br/>St Helier<br/>Jersey JE1 1ES</p>
              </div>

              <div>
                <h3 className="font-bold text-gray-900 mb-2">Principal Banker</h3>
                <p className="ml-4 whitespace-pre-line">Standard Bank Jersey Limited<br/>Standard Bank House<br/>PO Box 583<br/>47-49 La Motte Street<br/>St. Helier<br/>Jersey JE4 8XR</p>
              </div>
            </div>
          </section>

          {/* Company Data Table */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Company Data</h2>
            <div className="overflow-x-auto border border-gray-300 rounded-lg">
              <table className="w-full text-sm">
                <tbody>
                  <tr className="border-b border-gray-300 bg-gray-100">
                    <td className="border-r border-gray-300 px-4 py-3 font-bold bg-gray-100">DAVICTUS PLC</td>
                    <td className="px-4 py-3">DVT:LN</td>
                  </tr>
                  <tr className="border-b border-gray-300">
                    <td className="border-r border-gray-300 px-4 py-3 font-bold">ISIN</td>
                    <td className="px-4 py-3">JE00BYY5RQ34</td>
                  </tr>
                  <tr className="border-b border-gray-300 bg-gray-50">
                    <td className="border-r border-gray-300 px-4 py-3 font-bold">SEDOL</td>
                    <td className="px-4 py-3">BYY5RQ3</td>
                  </tr>
                  <tr className="border-b border-gray-300">
                    <td className="border-r border-gray-300 px-4 py-3 font-bold">Admission Date</td>
                    <td className="px-4 py-3">January 2016</td>
                  </tr>
                  <tr className="border-b border-gray-300 bg-gray-50">
                    <td className="border-r border-gray-300 px-4 py-3 font-bold">Corporation establishment</td>
                    <td className="px-4 py-3">The Company was incorporated and registered in Jersey as a public company limited by shares on 5 February 2015 under the Companies (Jersey) Law 1991, as amended, with the name daVictus plc, and registered number 117716. The Company is domiciled in Jersey. The Company is subject to the Takeover Code</td>
                  </tr>
                  <tr className="border-b border-gray-300">
                    <td className="border-r border-gray-300 px-4 py-3 font-bold">End of Business Year</td>
                    <td className="px-4 py-3">31/12/</td>
                  </tr>
                  <tr className="border-b border-gray-300 bg-gray-50">
                    <td className="border-r border-gray-300 px-4 py-3 font-bold">Accounting Standard</td>
                    <td className="px-4 py-3">IFRS</td>
                  </tr>
                  <tr className="border-b border-gray-300">
                    <td className="border-r border-gray-300 px-4 py-3 font-bold">Market</td>
                    <td className="px-4 py-3">Standard Listing on the London Stock Exchange's Main Market</td>
                  </tr>
                  <tr className="border-b border-gray-300 bg-gray-50">
                    <td className="border-r border-gray-300 px-4 py-3 font-bold">Instrument Type</td>
                    <td className="px-4 py-3">Equity</td>
                  </tr>
                  <tr className="border-b border-gray-300">
                    <td className="border-r border-gray-300 px-4 py-3 font-bold">Securities Type</td>
                    <td className="px-4 py-3">Ordinary Shares</td>
                  </tr>
                  <tr className="border-b border-gray-300 bg-gray-50">
                    <td className="border-r border-gray-300 px-4 py-3 font-bold">Par value</td>
                    <td className="px-4 py-3">No Par Value</td>
                  </tr>
                  <tr className="border-b border-gray-300">
                    <td className="border-r border-gray-300 px-4 py-3 font-bold">Authorised Capital</td>
                    <td className="px-4 py-3">Unlimited</td>
                  </tr>
                  <tr className="border-b border-gray-300 bg-gray-50">
                    <td className="border-r border-gray-300 px-4 py-3 font-bold">Shares Outstanding</td>
                    <td className="px-4 py-3">13,350,000</td>
                  </tr>
                  <tr className="border-b border-gray-300">
                    <td className="border-r border-gray-300 px-4 py-3 font-bold">Paid-up Capital</td>
                    <td className="px-4 py-3">£1,224,400</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border-r border-gray-300 px-4 py-3 font-bold">Shares Outstanding</td>
                    <td className="px-4 py-3">13,350,000</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Financial Information Table */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Financial Information</h2>
            <p className="text-gray-600 mb-6">Latest financial documents and announcements</p>
            <div className="overflow-x-auto border border-gray-300 rounded-lg">
              <table className="w-full text-xs sm:text-sm">
                <thead>
                  <tr className="bg-amber-100 border-b-2 border-gray-300">
                    <th className="border-r border-gray-300 px-3 py-3 text-left font-bold">Year</th>
                    <th className="border-r border-gray-300 px-3 py-3 text-left font-bold">Date</th>
                    <th className="border-r border-gray-300 px-3 py-3 text-left font-bold">Document</th>
                    <th className="px-3 py-3 text-left font-bold">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {financialData.map((item, idx) => (
                    <tr
                      key={idx}
                      className={`border-b border-gray-300 hover:bg-blue-50 ${
                        idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                      }`}
                    >
                      <td className="border-r border-gray-300 px-3 py-3">{item.year}</td>
                      <td className="border-r border-gray-300 px-3 py-3">{item.date}</td>
                      <td className="border-r border-gray-300 px-3 py-3">
                        {item.items ? (
                          <div>
                            <div className="font-semibold mb-2">{item.document}</div>
                            <ol className="list-decimal list-inside space-y-1">
                              {item.items.map((sub, idx) => (
                                <li key={idx} className="text-sm">{sub.title}</li>
                              ))}
                            </ol>
                          </div>
                        ) : (
                          item.document
                        )}
                      </td>
                      <td className="px-3 py-3">
                        {item.items ? (
                          <div className="space-y-2">
                            {item.items.map((sub, idx) => (
                              <div key={idx}>
                                <a
                                  href={sub.pdfUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-blue-600 hover:text-blue-800 font-semibold"
                                >
                                  Download
                                </a>
                              </div>
                            ))}
                          </div>
                        ) : (
                          item.pdfUrl && item.pdfUrl !== '#' ? (
                            <a
                              href={item.pdfUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-600 hover:text-blue-800 font-semibold"
                            >
                              Download
                            </a>
                          ) : null
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
