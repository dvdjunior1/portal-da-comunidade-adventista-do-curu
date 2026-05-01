import { IndexedEntity } from "./core-utils";
import type { Member, Ministry, ChurchEvent, PrayerRequest, FinancialTransaction } from "@shared/types";
export class MemberEntity extends IndexedEntity<Member> {
  static readonly entityName = "member";
  static readonly indexName = "members";
  static readonly initialState: Member = {
    id: "", name: "", birthDate: "", allowPublicBirthday: false, baptized: false
  };
  static seedData: ReadonlyArray<Member> = [
    { id: "m1", name: "Pastor Responsável", birthDate: "1980-05-15", allowPublicBirthday: true, baptized: true },
    { id: "m2", name: "João Silva", birthDate: "1995-10-20", allowPublicBirthday: true, baptized: true }
  ];
}
export class MinistryEntity extends IndexedEntity<Ministry> {
  static readonly entityName = "ministry";
  static readonly indexName = "ministries";
  static readonly initialState: Ministry = { id: "", name: "", leaderId: "", description: "" };
  static seedData: ReadonlyArray<Ministry> = [
    { id: "min1", name: "Louvor", leaderId: "m1", description: "Liderança da adoração musical." },
    { id: "min2", name: "Infantil", leaderId: "m2", description: "Cuidado e ensino para as crianças." }
  ];
}
export class EventEntity extends IndexedEntity<ChurchEvent> {
  static readonly entityName = "event";
  static readonly indexName = "events";
  static readonly initialState: ChurchEvent = {
    id: "", title: "", description: "", date: "", location: "", isPublic: true, type: "culto"
  };
  static seedData: ReadonlyArray<ChurchEvent> = [
    { id: "e1", title: "Culto de Adoração", description: "Encontro semanal de louvor.", date: new Date().toISOString(), location: "Templo Central", isPublic: true, type: "culto" },
    { id: "e2", title: "Reunião de Líderes", description: "Planejamento mensal.", date: new Date().toISOString(), location: "Sala 1", isPublic: false, type: "reuniao" }
  ];
}
export class PrayerRequestEntity extends IndexedEntity<PrayerRequest> {
  static readonly entityName = "prayer";
  static readonly indexName = "prayers";
  static readonly initialState: PrayerRequest = {
    id: "", requesterName: "", request: "", createdAt: 0, isPrayedFor: false
  };
}
export class FinancialTransactionEntity extends IndexedEntity<FinancialTransaction> {
  static readonly entityName = "finance";
  static readonly indexName = "finances";
  static readonly initialState: FinancialTransaction = {
    id: "", description: "", amount: 0, type: "income", date: "", category: ""
  };
}