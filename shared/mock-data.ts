import { Codal, UserProgress, SubjectEnum } from './types';
export const MOCK_CODALS: Codal[] = [
  {
    id: 'civ-1156',
    subject: SubjectEnum.CIVIL_LAW,
    code: 'Civil Code',
    article: 'Article 1156',
    text: 'An obligation is a juridical necessity to give, to do or not to do.',
    tags: ['Obligations']
  },
  {
    id: 'civ-1157',
    subject: SubjectEnum.CIVIL_LAW,
    code: 'Civil Code',
    article: 'Article 1157',
    text: 'Obligations arise from: (1) Law; (2) Contracts; (3) Quasi-contracts; (4) Acts or omissions punished by law; and (5) Quasi-delicts.',
    tags: ['Obligations']
  },
  {
    id: 'pol-3-1',
    subject: SubjectEnum.POLITICAL_LAW,
    code: 'Constitution',
    article: 'Article III, Section 1',
    text: 'No person shall be deprived of life, liberty, or property without due process of law, nor shall any person be denied the equal protection of the laws.',
    tags: ['Bill of Rights']
  },
  {
    id: 'crim-1',
    subject: SubjectEnum.CRIMINAL_LAW,
    code: 'Revised Penal Code',
    article: 'Article 1',
    text: 'This Code shall take effect on the first day of January, nineteen hundred and thirty-two.',
    tags: ['General Provisions']
  }
];
export const MOCK_USER_PROGRESS: UserProgress[] = [
  {
    id: 'civ-1156',
    codalId: 'civ-1156',
    nextReview: new Date(Date.now() - 86400000).toISOString(), // Yesterday
    interval: 1,
    repetition: 1,
    easeFactor: 2.5
  }
];