import { X } from 'lucide-react';

interface InvestorDisclaimerModalProps {
  isOpen: boolean;
  onAgree: () => void;
  onDisagree: () => void;
}

export function InvestorDisclaimerModal({
  isOpen,
  onAgree,
  onDisagree,
}: InvestorDisclaimerModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">
            Disclaimer
          </h2>
          <button
            onClick={onDisagree}
            className="text-gray-500 hover:text-gray-700"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6 space-y-4 text-gray-700 text-sm leading-relaxed">
          <p className="font-bold">
            ELECTRONIC VERSIONS OF THE MATERIALS YOU ARE SEEKING TO ACCESS ARE BEING MADE AVAILABLE ON THIS WEBSITE BY DAVICTUS PLC (THE "COMPANY") IN GOOD FAITH AND ARE FOR INFORMATION PURPOSES ONLY.
          </p>

          <p className="font-bold">
            THESE MATERIALS ARE NOT DIRECTED AT OR ACCESSIBLE BY PERSONS LOCATED IN THE UNITED STATES OR RESIDENT OR LOCATED IN AUSTRALIA, CANADA, JAPAN, THE REPUBLIC OF IRELAND OR THE REPUBLIC OF SOUTH AFRICA, OR PERSONS IN ANY OTHER JURISDICTION WHERE THE EXTENSION OF AVAILABILITY OF THE MATERIALS TO WHICH YOU ARE SEEKING ACCESS WOULD BREACH ANY APPLICABLE LAW OR REGULATION OR WOULD REQUIRE ANY REGISTRATION OR LICENSING WITHIN SUCH JURISDICTION.
          </p>

          <p>
            Please read this notice carefully – it applies to all persons who view this webpage. Please note that the disclaimer set out below may be altered or updated. You should read it in full each time you visit the site.
          </p>

          <p>
            Viewing the materials you are seeking to access may not be lawful in certain jurisdictions. In other jurisdictions, only certain categories of person may be allowed to view such materials. Any persons who wish to view these materials must first satisfy themselves that they are not subject to any local requirements that prohibit or restrict them from doing so.
          </p>

          <p>
            The information in the following pages is not intended for, and is not to be made available to, persons in the United States, Australia, Canada, Japan, the Republic of Ireland or the Republic of South Africa. Any announcements regarding securities offerings, or references to securities offerings, that are contained on these pages do not constitute an offering of those securities. Any offering of securities will be contained in a circular, or similar document, prepared by the Company for that purpose which will contain detailed information about the issuer and the offered securities, including a discussion of risks, the issuer's business and relevant financial information.
          </p>

          <p>
            Any securities referred to in these materials have not been and will not be registered under the US Securities Act of 1933, as amended (the "Securities Act"), or under the securities laws of any state or other jurisdiction of the United States and may not be offered, sold or delivered, directly or indirectly, in or into or from the United States except pursuant to an exemption from, or in a transaction not subject to, the registration requirements of the Securities Act and in compliance with any applicable securities laws of any state or other jurisdiction of the United States. There will be no public offer of securities in the United States.
          </p>

          <p>
            The materials are only addressed to and directed at persons in member states of the European Economic Area ("EEA") who are "qualified investors" within the meaning of Article 2(1)(e) of the Prospectus Directive (Directive 2003/71/EC and any amendments thereto including Directive 2010/73/EU to the extent implemented in the relevant EEA member state) and any relevant implementing measure in the relevant member state of the EEA. In addition, the information in the coming pages is directed only at: (i) persons who are outside the United Kingdom; (ii) persons in the United Kingdom who have professional experience in matters related to investments and who are investment professionals within the meaning of Article 19(5) of the Financial Services and Markets Act 2000 (Financial Promotion) Order 2005 (as amended) of the United Kingdom (the "Financial Promotion Order"); (iii) persons who fall within Articles 49(2)(a) to (d) ('high net worth companies, unincorporated associations etc.') of the Financial Promotion Order; (iv) certified high net worth individuals within Article 48 of the Order who, in this regard, have signed a statement dated within a period of 12 months ending on the date of receipt of this document complying with Part 1 of Schedule 5 of the Order stating that inter alia, they have either or both: (a) during the financial year immediately preceding the date on which the statement is signed an annual income of not less than £100,000; or (b) held, throughout the financial year immediately preceding the date on which the statement is signed, net assets to the value of not less than £250,000 (excluding the property which is their primary residence or any loan secured on that residence, any of their rights under a qualifying contract of insurance within the meaning of the Financial Services and Markets Act 2000 (Regulated Authorities) Order 2001, or any benefits (in the form of pensions or otherwise) which are payable on termination of their service or death or retirement and to which they are (or their dependants are), or may be entitled; (v) sophisticated investors falling within Article 50 of the Order; (vi) self-certified sophisticated investors falling within Article 50A of the Order; and (vii) other persons to whom it may lawfully be communicated (all such persons together being referred to as "Relevant Persons"). This information must not be acted on or relied on by other persons in the United Kingdom. Any investment or investment activity to which this information relates is available only to Relevant Persons and will be engaged in only with Relevant Persons. This information must not be acted on or relied on by persons who are not Relevant Persons.
          </p>

          <p>
            If you are not permitted to view materials on this website or are in any doubt as to whether you are permitted to view these materials, please exit this webpage. These materials must not be, released or otherwise forwarded, distributed or sent in or into or from the United States, Australia, Canada, Japan, the Republic of Ireland, the Republic of South Africa or any jurisdiction where the distribution of these materials would breach any applicable law or regulation or would require any registration or licensing within such jurisdiction. Persons receiving such documents (including custodians, nominees and trustees) must not distribute or send them in, into or from the United States, Australia, Canada, Japan, the Republic of Ireland or the Republic of South Africa.
          </p>

          <div className="border-t border-gray-200 pt-4">
            <h3 className="font-bold text-gray-900 mb-2">Basis of access</h3>
            <p>
              Access to electronic versions of these materials is being made available on this webpage by the Company in good faith and for information purposes only. Any person seeking access to this webpage represents and warrants to the Company that they are doing so for information purposes only. Making press announcements and other documents available in electronic format does not constitute an offer to sell or the solicitation of an offer to buy securities in the Company. Further, it does not constitute a recommendation by the Company or any other party to sell or buy securities in the Company.
            </p>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <h3 className="font-bold text-gray-900 mb-2">Confirmation of understanding and acceptance of disclaimer</h3>
            <p>
              By clicking on the "Agree" button, I warrant and represent that I am not located in the United States and am not resident or located in Australia, Canada, Japan, the Republic of Ireland or the Republic of South Africa or any other jurisdiction where accessing these materials is unlawful, and I agree that I will not transmit or otherwise send any materials contained in this website to any person in the United States, Australia, Canada, Japan, the Republic of Ireland, the Republic of South Africa or any other territory where to do so would breach applicable local law or regulation or would require registration or licensing within such jurisdiction.
            </p>
            <p className="mt-2">
              I have read and understood the disclaimer set out above. I understand that it may affect my rights and I agree to be bound by its terms. By clicking on the "Agree" button, I confirm that I am permitted to proceed to electronic versions of the materials.
            </p>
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
