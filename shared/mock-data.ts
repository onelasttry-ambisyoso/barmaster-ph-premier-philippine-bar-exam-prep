import { Codal, UserProgress, SubjectEnum } from './types';
export const MOCK_CODALS: Codal[] = [
  // CIVIL LAW (12)
  {
    id: 'civ-1156',
    subject: SubjectEnum.CIVIL_LAW,
    code: 'Civil Code',
    article: 'Article 1156',
    text: 'An obligation is a juridical necessity to give, to do or not to do.',
    tags: ['Obligations', 'Book IV']
  },
  {
    id: 'civ-1157',
    subject: SubjectEnum.CIVIL_LAW,
    code: 'Civil Code',
    article: 'Article 1157',
    text: 'Obligations arise from: (1) Law; (2) Contracts; (3) Quasi-contracts; (4) Acts or omissions punished by law; and (5) Quasi-delicts.',
    tags: ['Obligations', 'Book IV']
  },
  {
    id: 'civ-1170',
    subject: SubjectEnum.CIVIL_LAW,
    code: 'Civil Code',
    article: 'Article 1170',
    text: 'Those who in the performance of their obligations are guilty of fraud, negligence, or delay, and those who in any manner contravene the tenor thereof, are liable for damages.',
    tags: ['Obligations', 'Book IV']
  },
  {
    id: 'civ-1305',
    subject: SubjectEnum.CIVIL_LAW,
    code: 'Civil Code',
    article: 'Article 1305',
    text: 'Contract is a meeting of minds between two persons whereby one binds himself, with respect to the other, to give something or to render some service.',
    tags: ['Contracts', 'Book IV']
  },
  {
    id: 'civ-1306',
    subject: SubjectEnum.CIVIL_LAW,
    code: 'Civil Code',
    article: 'Article 1306',
    text: 'The contracting parties may establish such stipulations, clauses, terms and conditions as they may deem convenient, provided they are not contrary to law, morals, good customs, public order, or public policy.',
    tags: ['Contracts', 'Book IV']
  },
  {
    id: 'civ-1458',
    subject: SubjectEnum.CIVIL_LAW,
    code: 'Civil Code',
    article: 'Article 1458',
    text: 'By the contract of sale, one of the contracting parties obligates himself to transfer the ownership of and to deliver a determinate thing, and the other to pay therefore a price certain in money or its equivalent.',
    tags: ['Sales', 'Book IV']
  },
  {
    id: 'civ-414',
    subject: SubjectEnum.CIVIL_LAW,
    code: 'Civil Code',
    article: 'Article 414',
    text: 'All things which are not personal property are real property.',
    tags: ['Property', 'Book II']
  },
  {
    id: 'civ-427',
    subject: SubjectEnum.CIVIL_LAW,
    code: 'Civil Code',
    article: 'Article 427',
    text: 'The ownership of property may be exercised over things or rights.',
    tags: ['Property', 'Book II']
  },
  {
    id: 'civ-694',
    subject: SubjectEnum.CIVIL_LAW,
    code: 'Civil Code',
    article: 'Article 694',
    text: 'No co-ownership shall exist except when it is provided for by law, or by contract.',
    tags: ['Co-ownership', 'Book II']
  },
  {
    id: 'civ-1169',
    subject: SubjectEnum.CIVIL_LAW,
    code: 'Civil Code',
    article: 'Article 1169',
    text: 'If the obligation consists in the delivery of a determinate thing, the loss or destruction of such thing, even if through a fortuitous event, will extinguish the obligation.',
    tags: ['Obligations', 'Book IV']
  },
  {
    id: 'civ-2201',
    subject: SubjectEnum.CIVIL_LAW,
    code: 'Civil Code',
    article: 'Article 2201',
    text: 'In contracts and quasi-contracts, the damages for which the obligor who acted in good faith is liable shall consist, unless they have been stipulated, in the payment of the value of the loss which they have suffered, and of the profit which they failed to realize.',
    tags: ['Damages', 'Book IV']
  },
  {
    id: 'civ-1176',
    subject: SubjectEnum.CIVIL_LAW,
    code: 'Civil Code',
    article: 'Article 1176',
    text: 'The creditor may exercise the right to rescind the obligations of the debtor, if the latter should fail to perform them when they are due.',
    tags: ['Obligations', 'Book IV']
  },

  // POLITICAL LAW (12)
  {
    id: 'pol-3-1',
    subject: SubjectEnum.POLITICAL_LAW,
    code: '1987 Constitution',
    article: 'Article III, Section 1',
    text: 'No person shall be deprived of life, liberty, or property without due process of law, nor shall any person be denied the equal protection of the laws.',
    tags: ['Bill of Rights']
  },
  {
    id: 'pol-3-2',
    subject: SubjectEnum.POLITICAL_LAW,
    code: '1987 Constitution',
    article: 'Article III, Section 2',
    text: 'The right of the people to be secure in their persons, houses, papers, and effects against unreasonable searches and seizures of whatever nature and for any purpose shall be inviolable, and no search warrant or warrant of arrest shall issue except upon probable cause.',
    tags: ['Bill of Rights']
  },
  {
    id: 'pol-2-1-1',
    subject: SubjectEnum.POLITICAL_LAW,
    code: '1987 Constitution',
    article: 'Article II, Section 1',
    text: 'The Philippines is a democratic and republican State. Sovereignty resides in the people and all government authority emanates from them.',
    tags: ['Declaration of Principles']
  },
  {
    id: 'pol-6-1',
    subject: SubjectEnum.POLITICAL_LAW,
    code: '1987 Constitution',
    article: 'Article VI, Section 1',
    text: 'The legislative power shall be vested in the Congress of the Philippines which shall consist of a Senate and a House of Representatives.',
    tags: ['Legislative Department']
  },
  {
    id: 'pol-7-1',
    subject: SubjectEnum.POLITICAL_LAW,
    code: '1987 Constitution',
    article: 'Article VII, Section 1',
    text: 'The executive power shall be vested in the President of the Philippines, but the President shall have the power to veto bills passed by Congress.',
    tags: ['Executive Department']
  },
  {
    id: 'pol-8-1',
    subject: SubjectEnum.POLITICAL_LAW,
    code: '1987 Constitution',
    article: 'Article VIII, Section 1',
    text: 'Judicial power shall be vested in one Supreme Court and in such lower courts as may be established by law.',
    tags: ['Judicial Department']
  },
  {
    id: 'pol-3-14-1',
    subject: SubjectEnum.POLITICAL_LAW,
    code: '1987 Constitution',
    article: 'Article III, Section 14(1)',
    text: 'No person shall be held to answer for a criminal offense without due process of law.',
    tags: ['Bill of Rights']
  },
  {
    id: 'pol-3-19',
    subject: SubjectEnum.POLITICAL_LAW,
    code: '1987 Constitution',
    article: 'Article III, Section 19',
    text: 'Excessive fines shall not be imposed, nor cruel, degrading or inhuman punishment inflicted.',
    tags: ['Bill of Rights']
  },
  {
    id: 'pol-2-26',
    subject: SubjectEnum.POLITICAL_LAW,
    code: '1987 Constitution',
    article: 'Article II, Section 26',
    text: 'The State shall guarantee equal access to opportunities for public service, and prohibit political dynasties as may be defined by law.',
    tags: ['Declaration of Principles']
  },
  {
    id: 'pol-6-16-3',
    subject: SubjectEnum.POLITICAL_LAW,
    code: '1987 Constitution',
    article: 'Article VI, Section 16(3)',
    text: 'Each House may determine the rules of its proceedings.',
    tags: ['Legislative Department']
  },
  {
    id: 'pol-11-1',
    subject: SubjectEnum.POLITICAL_LAW,
    code: '1987 Constitution',
    article: 'Article XI, Section 1',
    text: 'Public office is a public trust. Public officers and employees must at all times be accountable to the people, serve them with utmost responsibility, integrity, loyalty, and efficiency, act with patriotism and justice, and lead modest lives.',
    tags: ['Accountability']
  },
  {
    id: 'pol-3-4',
    subject: SubjectEnum.POLITICAL_LAW,
    code: '1987 Constitution',
    article: 'Article III, Section 4',
    text: 'No law shall be passed abridging the freedom of speech, of expression, or of the press, or the right of the people peaceably to assemble and petition the government for redress of grievances.',
    tags: ['Bill of Rights']
  },

  // TAXATION LAW (12)
  {
    id: 'tax-21',
    subject: SubjectEnum.TAXATION_LAW,
    code: 'NIRC',
    article: 'Section 21',
    text: 'A person who is not a resident of the Philippines but who temporarily stays therein for a period of more than one hundred eighty-three days during any twelve-month period shall be considered a non-resident citizen for tax purposes.',
    tags: ['Income Tax', 'Residency']
  },
  {
    id: 'tax-22-y',
    subject: SubjectEnum.TAXATION_LAW,
    code: 'NIRC',
    article: 'Section 22(Y)',
    text: 'The term individual means a natural person, including an estate of a deceased person.',
    tags: ['Income Tax', 'Definitions']
  },
  {
    id: 'tax-23',
    subject: SubjectEnum.TAXATION_LAW,
    code: 'NIRC',
    article: 'Section 23',
    text: 'A citizen of the Philippines who is working and deriving income from abroad, the income taxes imposed by this Title from which he is exempt, shall be collected by the Bureau of Internal Revenue through the Philippine Consular Offices abroad.',
    tags: ['Income Tax', 'OFW']
  },
  {
    id: 'tax-24-a',
    subject: SubjectEnum.TAXATION_LAW,
    code: 'NIRC',
    article: 'Section 24(A)',
    text: 'Rates of tax on citizens or residents of the Philippines. A citizen or a resident individual engaged in business or occupation shall pay an income tax in accordance with the following schedule.',
    tags: ['Income Tax', 'Graduated Rates']
  },
  {
    id: 'tax-32-a',
    subject: SubjectEnum.TAXATION_LAW,
    code: 'NIRC',
    article: 'Section 32(A)',
    text: 'Gross income includes all income derived from whatever source, including compensation for services, business income, gains from property, interests, rents, dividends, and prizes.',
    tags: ['Income Tax', 'Gross Income']
  },
  {
    id: 'tax-34-h',
    subject: SubjectEnum.TAXATION_LAW,
    code: 'NIRC',
    article: 'Section 34(H)',
    text: 'Business expenses allowed as deductions from gross income.',
    tags: ['Income Tax', 'Deductions']
  },
  {
    id: 'tax-106',
    subject: SubjectEnum.TAXATION_LAW,
    code: 'NIRC',
    article: 'Section 106',
    text: 'Persons liable. Any person who, in the course of his trade or business, sells, barters, exchanges, leases goods or properties, renders services shall be liable to percentage tax.',
    tags: ['Percentage Tax']
  },
  {
    id: 'tax-116',
    subject: SubjectEnum.TAXATION_LAW,
    code: 'NIRC',
    article: 'Section 116',
    text: 'Persons exempt from VAT. Small businesses with gross sales not exceeding Three million pesos (P3,000,000.00) per annum.',
    tags: ['VAT', 'Exemptions']
  },
  {
    id: 'tax-127',
    subject: SubjectEnum.TAXATION_LAW,
    code: 'NIRC',
    article: 'Section 127',
    text: 'Persons engaged in business shall be liable to local business tax.',
    tags: ['Local Taxation']
  },
  {
    id: 'tax-228',
    subject: SubjectEnum.TAXATION_LAW,
    code: 'NIRC',
    article: 'Section 228',
    text: 'Taxpayer may request BIR to conduct an inventory taking before filing return.',
    tags: ['Audit', 'Assessment']
  },
  {
    id: 'tax-204',
    subject: SubjectEnum.TAXATION_LAW,
    code: 'NIRC',
    article: 'Section 204',
    text: 'Authority to conduct inventory taking. The Commissioner may order inventory taking.',
    tags: ['Audit', 'Assessment']
  },
  {
    id: 'tax-222',
    subject: SubjectEnum.TAXATION_LAW,
    code: 'NIRC',
    article: 'Section 222',
    text: 'Exceptions to prescription. No return filed, assessment expires after 10 years.',
    tags: ['Prescription']
  },

  // MERCANTILE LAW (12)
  {
    id: 'merc-neg-1170',
    subject: SubjectEnum.MERCANTILE_LAW,
    code: 'Negotiable Instruments Law',
    article: 'Section 1170',
    text: 'The instrument is payable to bearer when it does not state a specific payee.',
    tags: ['Negotiable Instruments']
  },
  {
    id: 'merc-neg-52',
    subject: SubjectEnum.MERCANTILE_LAW,
    code: 'Negotiable Instruments Law',
    article: 'Section 52',
    text: 'The holder in due course is a holder who has taken the instrument under the following conditions.',
    tags: ['Negotiable Instruments']
  },
  {
    id: 'merc-neg-1',
    subject: SubjectEnum.MERCANTILE_LAW,
    code: 'Negotiable Instruments Law',
    article: 'Section 1',
    text: 'An instrument to be negotiable must conform to the following requirements.',
    tags: ['Negotiable Instruments']
  },
  {
    id: 'merc-ins-13',
    subject: SubjectEnum.MERCANTILE_LAW,
    code: 'Insurance Code',
    article: 'Section 13',
    text: 'Every insurance contract shall be in writing.',
    tags: ['Insurance']
  },
  {
    id: 'merc-ins-2',
    subject: SubjectEnum.MERCANTILE_LAW,
    code: 'Insurance Code',
    article: 'Section 2',
    text: 'Insurance is a contract whereby one undertakes for a consideration to indemnify another against loss.',
    tags: ['Insurance']
  },
  {
    id: 'merc-corp-10',
    subject: SubjectEnum.MERCANTILE_LAW,
    code: 'Corporation Code',
    article: 'Section 10',
    text: 'Meetings of directors may be held anywhere in the Philippines.',
    tags: ['Corporations']
  },
  {
    id: 'merc-corp-11',
    subject: SubjectEnum.MERCANTILE_LAW,
    code: 'Corporation Code',
    article: 'Section 11',
    text: 'A corporation may be formed by natural persons.',
    tags: ['Corporations']
  },
  {
    id: 'merc-corp-74',
    subject: SubjectEnum.MERCANTILE_LAW,
    code: 'Corporation Code',
    article: 'Section 74',
    text: 'Dividends may be paid only out of unrestricted retained earnings.',
    tags: ['Corporations']
  },
  {
    id: 'merc-neg-75',
    subject: SubjectEnum.MERCANTILE_LAW,
    code: 'Negotiable Instruments Law',
    article: 'Section 75',
    text: 'Presentment for acceptance is necessary only in certain cases.',
    tags: ['Negotiable Instruments']
  },
  {
    id: 'merc-ins-68',
    subject: SubjectEnum.MERCANTILE_LAW,
    code: 'Insurance Code',
    article: 'Section 68',
    text: 'An insurer is deemed to have waived inquiry as to misrepresentation.',
    tags: ['Insurance']
  },
  {
    id: 'merc-corp-47',
    subject: SubjectEnum.MERCANTILE_LAW,
    code: 'Corporation Code',
    article: 'Section 47',
    text: 'Corporate bylaws shall be approved by majority vote.',
    tags: ['Corporations']
  },
  {
    id: 'merc-neg-191',
    subject: SubjectEnum.MERCANTILE_LAW,
    code: 'Negotiable Instruments Law',
    article: 'Section 191',
    text: "Promissory note payable on demand is negotiable.",
    tags: ['Negotiable Instruments']
  },

  // CRIMINAL LAW (12)
  {
    id: 'crim-1',
    subject: SubjectEnum.CRIMINAL_LAW,
    code: 'Revised Penal Code',
    article: 'Article 1',
    text: 'This Code shall take effect on the first day of January, nineteen hundred and thirty-two.',
    tags: ['General Provisions']
  },
  {
    id: 'crim-3',
    subject: SubjectEnum.CRIMINAL_LAW,
    code: 'Revised Penal Code',
    article: 'Article 3',
    text: 'Felonies are committed either by dolo or culpa.',
    tags: ['Felonies']
  },
  {
    id: 'crim-4',
    subject: SubjectEnum.CRIMINAL_LAW,
    code: 'Revised Penal Code',
    article: 'Article 4',
    text: 'Criminal liability is incurred by any person committing a felony although merely by negligence.',
    tags: ['Felonies']
  },
  {
    id: 'crim-6',
    subject: SubjectEnum.CRIMINAL_LAW,
    code: 'Revised Penal Code',
    article: 'Article 6',
    text: 'Consummated, frustrated, and attempted felonies.',
    tags: ['Stages of Felony']
  },
  {
    id: 'crim-11',
    subject: SubjectEnum.CRIMINAL_LAW,
    code: 'Revised Penal Code',
    article: 'Article 11',
    text: 'Justifying circumstances.',
    tags: ['Justifying Circumstances']
  },
  {
    id: 'crim-12',
    subject: SubjectEnum.CRIMINAL_LAW,
    code: 'Revised Penal Code',
    article: 'Article 12',
    text: 'Circumstances which exempt from criminal liability.',
    tags: ['Exempting Circumstances']
  },
  {
    id: 'crim-13',
    subject: SubjectEnum.CRIMINAL_LAW,
    code: 'Revised Penal Code',
    article: 'Article 13',
    text: 'Mitigating circumstances.',
    tags: ['Mitigating Circumstances']
  },
  {
    id: 'crim-14',
    subject: SubjectEnum.CRIMINAL_LAW,
    code: 'Revised Penal Code',
    article: 'Article 14',
    text: 'Aggravating circumstances.',
    tags: ['Aggravating Circumstances']
  },
  {
    id: 'crim-248',
    subject: SubjectEnum.CRIMINAL_LAW,
    code: 'Revised Penal Code',
    article: 'Article 248',
    text: 'Murder is committed with any of the following qualifying circumstances.',
    tags: ['Murder']
  },
  {
    id: 'crim-249',
    subject: SubjectEnum.CRIMINAL_LAW,
    code: 'Revised Penal Code',
    article: 'Article 249',
    text: 'Homicide.',
    tags: ['Homicide']
  },
  {
    id: 'crim-263',
    subject: SubjectEnum.CRIMINAL_LAW,
    code: 'Revised Penal Code',
    article: 'Article 263',
    text: 'Light felonies.',
    tags: ['Light Felonies']
  },
  {
    id: 'crim-266-a',
    subject: SubjectEnum.CRIMINAL_LAW,
    code: 'Revised Penal Code',
    article: 'Article 266-A',
    text: 'Rape.',
    tags: ['Rape']
  },

  // REMEDIAL LAW (12)
  {
    id: 'rem-1',
    subject: SubjectEnum.REMEDIAL_LAW,
    code: 'Rules of Court',
    article: 'Rule 1, Section 1',
    text: 'These rules shall govern the procedure to be observed in actions, civil or criminal, and special proceedings.',
    tags: ['General Provisions']
  },
  {
    id: 'rem-2',
    subject: SubjectEnum.REMEDIAL_LAW,
    code: 'Rules of Court',
    article: 'Rule 2, Section 2',
    text: 'An action is an ordinary suit in a court of justice.',
    tags: ['Civil Actions']
  },
  {
    id: 'rem-6-1',
    subject: SubjectEnum.REMEDIAL_LAW,
    code: 'Rules of Court',
    article: 'Rule 6, Section 1',
    text: 'A complaint is a pleading alleging the ultimate facts constituting the plaintiff\'s cause or causes of action.',
    tags: ['Pleadings']
  },
  {
    id: 'rem-8-5',
    subject: SubjectEnum.REMEDIAL_LAW,
    code: 'Rules of Court',
    article: 'Rule 8, Section 5',
    text: 'Fraud, mistake, malice, intent, knowledge, or other condition of the mind must be averred specifically.',
    tags: ['Manner of Making Allegations']
  },
  {
    id: 'rem-35-1',
    subject: SubjectEnum.REMEDIAL_LAW,
    code: 'Rules of Court',
    article: 'Rule 35, Section 1',
    text: 'Judgment on the pleadings may be rendered when an answer fails to tender an issue.',
    tags: ['Summary Procedure']
  },
  {
    id: 'rem-65-1',
    subject: SubjectEnum.REMEDIAL_LAW,
    code: 'Rules of Court',
    article: 'Rule 65, Section 1',
    text: 'Petition for certiorari when any tribunal exercises judicial power in grave abuse.',
    tags: ['Special Civil Actions']
  },
  {
    id: 'rem-113-1',
    subject: SubjectEnum.REMEDIAL_LAW,
    code: 'Rules of Court',
    article: 'Rule 113, Section 1',
    text: 'Arrest without warrant.',
    tags: ['Arrest']
  },
  {
    id: 'rem-112-1',
    subject: SubjectEnum.REMEDIAL_LAW,
    code: 'Rules of Court',
    article: 'Rule 112, Section 1',
    text: 'Preliminary investigation.',
    tags: ['Preliminary Investigation']
  },
  {
    id: 'rem-124-2a',
    subject: SubjectEnum.REMEDIAL_LAW,
    code: 'Rules of Court',
    article: 'Rule 124, Section 2(a)',
    text: 'Appellate jurisdiction.',
    tags: ['Appeals']
  },
  {
    id: 'rem-41-1',
    subject: SubjectEnum.REMEDIAL_LAW,
    code: 'Rules of Court',
    article: 'Rule 41, Section 1',
    text: 'Appeal by notice of appeal.',
    tags: ['Appeals']
  },
  {
    id: 'rem-132-10',
    subject: SubjectEnum.REMEDIAL_LAW,
    code: 'Rules of Court',
    article: 'Rule 132, Section 10',
    text: 'Witness must be sworn.',
    tags: ['Arraignment and Pre-trial']
  },
  {
    id: 'rem-110-1',
    subject: SubjectEnum.REMEDIAL_LAW,
    code: 'Rules of Court',
    article: 'Rule 110, Section 1',
    text: 'Criminal actions shall be prosecuted under the direction of the prosecutor.',
    tags: ['Criminal Actions']
  },

  // LABOR LAW (12)
  {
    id: 'lab-1',
    subject: SubjectEnum.LABOR_LAW,
    code: 'Labor Code',
    article: 'Article 1',
    text: 'Name of Decree. This Decree shall be known as the Labor Code of the Philippines.',
    tags: ['General Provisions']
  },
  {
    id: 'lab-97-b',
    subject: SubjectEnum.LABOR_LAW,
    code: 'Labor Code',
    article: 'Article 97(b)',
    text: 'Employer means any person acting directly or indirectly in the interest of an employer in relation to an employee.',
    tags: ['Recruitment']
  },
  {
    id: 'lab-82',
    subject: SubjectEnum.LABOR_LAW,
    code: 'Labor Code',
    article: 'Article 82',
    text: 'Coverage. This Title shall apply to all establishments and undertakings.',
    tags: ['Working Conditions']
  },
  {
    id: 'lab-83',
    subject: SubjectEnum.LABOR_LAW,
    code: 'Labor Code',
    article: 'Article 83',
    text: 'Normal hours of work.',
    tags: ['Working Conditions']
  },
  {
    id: 'lab-87',
    subject: SubjectEnum.LABOR_LAW,
    code: 'Labor Code',
    article: 'Article 87',
    text: 'Overtime compensation.',
    tags: ['Working Conditions']
  },
  {
    id: 'lab-94',
    subject: SubjectEnum.LABOR_LAW,
    code: 'Labor Code',
    article: 'Article 94',
    text: 'Holiday pay.',
    tags: ['Working Conditions']
  },
  {
    id: 'lab-279',
    subject: SubjectEnum.LABOR_LAW,
    code: 'Labor Code',
    article: 'Article 279',
    text: 'Security of tenure. No employee shall be dismissed except for just cause.',
    tags: ['Security of Tenure']
  },
  {
    id: 'lab-294',
    subject: SubjectEnum.LABOR_LAW,
    code: 'Labor Code',
    article: 'Article 294',
    text: 'Right to self-organization.',
    tags: ['Labor Relations']
  },
  {
    id: 'lab-211',
    subject: SubjectEnum.LABOR_LAW,
    code: 'Labor Code',
    article: 'Article 211',
    text: 'Declaration of policy.',
    tags: ['Labor Relations']
  },
  {
    id: 'lab-248',
    subject: SubjectEnum.LABOR_LAW,
    code: 'Labor Code',
    article: 'Article 248',
    text: 'Unfair labor practices of employers.',
    tags: ['Unfair Labor Practices']
  },
  {
    id: 'lab-255',
    subject: SubjectEnum.LABOR_LAW,
    code: 'Labor Code',
    article: 'Article 255',
    text: 'Exclusive bargaining representative.',
    tags: ['Labor Relations']
  },
  {
    id: 'lab-287',
    subject: SubjectEnum.LABOR_LAW,
    code: 'Labor Code',
    article: 'Article 287',
    text: 'Retirement benefits.',
    tags: ['Retirement']
  },

  // LEGAL ETHICS (12)
  {
    id: 'ethics-1',
    subject: SubjectEnum.LEGAL_ETHICS,
    code: 'Code of Professional Responsibility',
    article: 'Canon 1',
    text: 'A lawyer shall uphold the constitution, obey the laws of the land and promote respect for law and legal processes.',
    tags: ['Professional Responsibility']
  },
  {
    id: 'ethics-7',
    subject: SubjectEnum.LEGAL_ETHICS,
    code: 'Code of Professional Responsibility',
    article: 'Canon 7',
    text: 'A lawyer shall not engage in any conduct that adversely reflects on his fitness to practice law.',
    tags: ['Professional Responsibility']
  },
  {
    id: 'ethics-10',
    subject: SubjectEnum.LEGAL_ETHICS,
    code: 'Code of Professional Responsibility',
    article: 'Canon 10',
    text: 'A lawyer owes candor, fairness and good faith to the court.',
    tags: ['Duties to Court']
  },
  {
    id: 'ethics-15',
    subject: SubjectEnum.LEGAL_ETHICS,
    code: 'Code of Professional Responsibility',
    article: 'Canon 15',
    text: 'A lawyer shall observe candor and fairness in the service of his client.',
    tags: ['Duties to Client']
  },
  {
    id: 'ethics-16',
    subject: SubjectEnum.LEGAL_ETHICS,
    code: 'Code of Professional Responsibility',
    article: 'Canon 16',
    text: 'A lawyer shall hold in trust all moneys of his client.',
    tags: ['Client Funds']
  },
  {
    id: 'ethics-17',
    subject: SubjectEnum.LEGAL_ETHICS,
    code: 'Code of Professional Responsibility',
    article: 'Canon 17',
    text: 'A lawyer shall not do any act which may make a client uncomfortable.',
    tags: ['Client Relations']
  },
  {
    id: 'ethics-18',
    subject: SubjectEnum.LEGAL_ETHICS,
    code: 'Code of Professional Responsibility',
    article: 'Canon 18',
    text: 'A lawyer shall serve his client with competence and diligence.',
    tags: ['Competence']
  },
  {
    id: 'ethics-19',
    subject: SubjectEnum.LEGAL_ETHICS,
    code: 'Code of Professional Responsibility',
    article: 'Canon 19',
    text: 'A lawyer shall represent his client within the bounds of law.',
    tags: ['Client Representation']
  },
  {
    id: 'ethics-20-1',
    subject: SubjectEnum.LEGAL_ETHICS,
    code: 'Code of Professional Responsibility',
    article: 'Canon 20, Rule 20.1',
    text: 'A lawyer shall not decline appointment as counsel de officio.',
    tags: ['Pro Bono']
  },
  {
    id: 'ethics-21',
    subject: SubjectEnum.LEGAL_ETHICS,
    code: 'Code of Professional Responsibility',
    article: 'Canon 21',
    text: 'A lawyer shall preserve confidentiality of client information.',
    tags: ['Confidentiality']
  },
    {
      id: 'ethics-22',
      subject: SubjectEnum.LEGAL_ETHICS,
      code: 'Code of Professional Responsibility',
      article: 'Canon 22',
      text: 'A lawyer shall not engage in unlawful, dishonest, immoral or deceitful conduct.',
      tags: ['Conduct']
    },
  {
    id: 'ethics-2',
    subject: SubjectEnum.LEGAL_ETHICS,
    code: 'Code of Professional Responsibility',
    article: 'Canon 2',
    text: 'A lawyer shall not counsel or abet unauthorized practice of law.',
    tags: ['Unauthorized Practice']
  }
];
export const MOCK_USER_PROGRESS: UserProgress[] = [
  {
    id: 'up-1',
    codalId: 'civ-1156',
    nextReview: new Date(Date.now() - 86400000).toISOString(), // Yesterday - due
    interval: 1,
    repetition: 1,
    easeFactor: 2.5
  },
  {
    id: 'up-2',
    codalId: 'civ-1157',
    nextReview: new Date().toISOString(), // Today - due
    interval: 3,
    repetition: 2,
    easeFactor: 2.3
  },
  {
    id: 'up-3',
    codalId: 'pol-3-1',
    nextReview: new Date(Date.now() + 86400000 * 2).toISOString(), // Tomorrow
    interval: 2,
    repetition: 3,
    easeFactor: 2.6
  },
  {
    id: 'up-4',
    codalId: 'crim-1',
    nextReview: new Date(Date.now() - 86400000 * 3).toISOString(), // 3 days overdue
    interval: 1,
    repetition: 1,
    easeFactor: 2.0
  },
  {
    id: 'up-5',
    codalId: 'tax-21',
    nextReview: new Date(Date.now() + 86400000 * 7).toISOString(), // 1 week
    interval: 7,
    repetition: 4,
    easeFactor: 2.8
  },
  {
    id: 'up-6',
    codalId: 'merc-neg-1170',
    nextReview: new Date().toISOString(), // Today
    interval: 4,
    repetition: 2,
    easeFactor: 2.4
  },
  {
    id: 'up-7',
    codalId: 'rem-1',
    nextReview: new Date(Date.now() + 86400000 * 14).toISOString(), // 2 weeks
    interval: 14,
    repetition: 5,
    easeFactor: 2.9
  },
  {
    id: 'up-8',
    codalId: 'lab-1',
    nextReview: new Date(Date.now() - 86400000).toISOString(), // Yesterday
    interval: 2,
    repetition: 2,
    easeFactor: 2.2
  },
  {
    id: 'up-9',
    codalId: 'ethics-1',
    nextReview: new Date(Date.now() + 86400000 * 30).toISOString(), // 1 month
    interval: 30,
    repetition: 6,
    easeFactor: 3.0
  },
  {
    id: 'up-10',
    codalId: 'civ-1170',
    nextReview: new Date(Date.now() + 86400000).toISOString(), // Tomorrow
    interval: 5,
    repetition: 3,
    easeFactor: 2.7
  },
  {
    id: 'up-11',
    codalId: 'pol-3-2',
    nextReview: new Date(Date.now() - 86400000 * 2).toISOString(), // 2 days overdue
    interval: 1,
    repetition: 1,
    easeFactor: 1.8
  },
  {
    id: 'up-12',
    codalId: 'crim-3',
    nextReview: new Date().toISOString(), // Today
    interval: 6,
    repetition: 4,
    easeFactor: 2.5
  }
];