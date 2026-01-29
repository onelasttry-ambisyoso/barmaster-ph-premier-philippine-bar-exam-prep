import { IndexedEntity } from "./core-utils";
import { Codal, UserProgress } from "@shared/types";
import { MOCK_CODALS } from "@shared/mock-data";
export class CodalEntity extends IndexedEntity<Codal> {
  static readonly entityName = "codal";
  static readonly indexName = "codals";
  static readonly initialState: Codal = {
    id: "",
    subject: "" as any,
    code: "",
    article: "",
    text: "",
    tags: []
  };
  static seedData = MOCK_CODALS;
}
export class UserProgressEntity extends IndexedEntity<UserProgress> {
  static readonly entityName = "progress";
  static readonly indexName = "progress_records";
  static readonly initialState: UserProgress = {
    id: "",
    codalId: "",
    nextReview: new Date().toISOString(),
    interval: 0,
    repetition: 0,
    easeFactor: 2.5
  };
  static keyOf(state: UserProgress): string {
    return state.id || state.codalId;
  }
}