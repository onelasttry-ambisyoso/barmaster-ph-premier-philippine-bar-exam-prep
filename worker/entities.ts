import { IndexedEntity } from "./core-utils";
import { Codal, UserProgress } from "@shared/types";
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
}
export class UserProgressEntity extends IndexedEntity<UserProgress & { id: string }> {
  static readonly entityName = "progress";
  static readonly indexName = "progress_records";
  static readonly initialState: UserProgress & { id: string } = {
    id: "",
    codalId: "",
    nextReview: new Date().toISOString(),
    interval: 0,
    repetition: 0,
    easeFactor: 2.5
  };
  static keyOf(state: UserProgress & { id: string }): string {
    return state.codalId;
  }
}