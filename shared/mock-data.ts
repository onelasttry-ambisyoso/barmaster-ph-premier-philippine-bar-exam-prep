import { Codal, UserProgress, SubjectEnum } from './types';
export const MOCK_CODALS: Codal[] = [
  {
    id: 'pol-3-1',
    subject: SubjectEnum.POLITICAL_LAW,
    code: '1987 Constitution',
    article: 'Article III, Section 1',
    text: 'No person shall be deprived of life, liberty, or property without due process of law, nor shall any person be denied the equal protection of the laws.',
    tags: ['Bill of Rights', 'Due Process']
  },
  {
    id: 'civ-1156',
    subject: SubjectEnum.CIVIL_LAW,
    code: 'Civil Code',
    article: 'Article 1156',
    text: 'An obligation is a juridical necessity to give, to do or not to do.',
    tags: ['Obligations', 'General Provisions']
  },
  {
    id: 'tax-21',
    subject: SubjectEnum.TAXATION_LAW,
    code: 'NIRC',
    article: 'Section 21',
    text: 'A person who is not a resident of the Philippines but who temporarily stays therein for a period of more than one hundred eighty-three days during any twelve-month period shall be considered a non-resident citizen for tax purposes.',
    tags: ['Income Tax', 'Residency']
  },
  {
    id: 'merc-neg-1',
    subject: SubjectEnum.MERCANTILE_LAW,
    code: 'Negotiable Instruments Law',
    article: 'Section 1',
    text: 'An instrument to be negotiable must conform to the following requirements: (a) It must be in writing and signed by the maker or drawer; (b) Must contain an unconditional promise or order to pay a sum certain in money; (c) Must be payable on demand, or at a fixed or determinable future time; (d) Must be payable to order or to bearer.',
    tags: ['Negotiable Instruments']
  },
  {
    id: 'crim-3',
    subject: SubjectEnum.CRIMINAL_LAW,
    code: 'Revised Penal Code',
    article: 'Article 3',
    text: 'Felonies are committed not only by means of deceit (dolo) but also by means of fault (culpa). There is deceit when the act is performed with deliberate intent; and there is fault when the wrongful act results from imprudence, negligence, lack of foresight, or lack of skill.',
    tags: ['Felonies', 'Dolo and Culpa']
  },
  {
    id: 'rem-1',
    subject: SubjectEnum.REMEDIAL_LAW,
    code: 'Rules of Court',
    article: 'Rule 1, Section 1',
    text: 'These rules shall govern the procedure to be observed in actions, civil or criminal, and special proceedings.',
    tags: ['General Provisions']
  },
  {
    id: 'lab-1',
    subject: SubjectEnum.LABOR_LAW,
    code: 'Labor Code',
    article: 'Article 1',
    text: 'Name of Decree. This Decree shall be known as the Labor Code of the Philippines.',
    tags: ['General Provisions']
  },
  {
    id: 'ethics-1',
    subject: SubjectEnum.LEGAL_ETHICS,
    code: 'Code of Professional Responsibility',
    article: 'Canon 1',
    text: 'A lawyer shall uphold the constitution, obey the laws of the land and promote respect for law and legal processes.',
    tags: ['Professional Responsibility']
  }
];
export const MOCK_USER_PROGRESS: UserProgress[] = [
  {
    id: 'up-1',
    codalId: 'civ-1156',
    nextReview: new Date(Date.now() - 86400000).toISOString(),
    interval: 1,
    repetition: 1,
    easeFactor: 2.5
  }
];