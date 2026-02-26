export const __esModule: boolean;
export namespace Prisma {
    namespace TransactionIsolationLevel {
        let Serializable: string;
    }
    namespace UserScalarFieldEnum {
        let id: string;
        let email: string;
        let password_hash: string;
        let role: string;
        let failed_attempts: string;
        let locked_until: string;
        let two_factor_secret: string;
        let two_factor_enabled: string;
        let created_at: string;
        let updated_at: string;
    }
    namespace AuditLogScalarFieldEnum {
        let id_1: string;
        export { id_1 as id };
        export let action: string;
        export let entity: string;
        export let entityId: string;
        export let details: string;
        export let performedBy: string;
        export let createdAt: string;
    }
    namespace StudentScalarFieldEnum {
        let id_2: string;
        export { id_2 as id };
        export let user_id: string;
        export let first_name: string;
        export let last_name: string;
        export let date_of_birth: string;
        export let guardian_name: string;
        export let guardian_phone: string;
        export let player_role: string;
        export let medical_info: string;
        export let photo_url: string;
        export let is_active: string;
        let created_at_1: string;
        export { created_at_1 as created_at };
        let updated_at_1: string;
        export { updated_at_1 as updated_at };
        export let batting_style: string;
        export let bowling_style: string;
    }
    namespace MatchScalarFieldEnum {
        let id_3: string;
        export { id_3 as id };
        export let date: string;
        export let venue: string;
        export let match_type: string;
        export let status: string;
        export let home_team_name: string;
        export let away_team_name: string;
        export let toss_winner: string;
        export let toss_decision: string;
        export let winner: string;
        export let margin: string;
        let created_at_2: string;
        export { created_at_2 as created_at };
        let updated_at_2: string;
        export { updated_at_2 as updated_at };
    }
    namespace MatchSquadScalarFieldEnum {
        let id_4: string;
        export { id_4 as id };
        export let match_id: string;
        export let student_id: string;
        export let team_side: string;
        export let is_captain: string;
        export let is_wicket_keeper: string;
    }
    namespace InningScalarFieldEnum {
        let id_5: string;
        export { id_5 as id };
        let match_id_1: string;
        export { match_id_1 as match_id };
        let team_side_1: string;
        export { team_side_1 as team_side };
        export let inning_number: string;
        export let total_runs: string;
        export let wickets: string;
        export let overs: string;
    }
    namespace OverScalarFieldEnum {
        let id_6: string;
        export { id_6 as id };
        export let inning_id: string;
        export let over_number: string;
        export let bowler_name: string;
    }
    namespace BallScalarFieldEnum {
        let id_7: string;
        export { id_7 as id };
        export let over_id: string;
        export let ball_number: string;
        export let batsman_name: string;
        export let non_striker_name: string;
        let bowler_name_1: string;
        export { bowler_name_1 as bowler_name };
        export let runs_scored: string;
        export let extras: string;
        export let extra_type: string;
        export let is_wicket: string;
        export let wicket_type: string;
        export let dismissed_player_name: string;
        export let commentary: string;
    }
    namespace AdminScalarFieldEnum {
        let id_8: string;
        export { id_8 as id };
        let user_id_1: string;
        export { user_id_1 as user_id };
        let first_name_1: string;
        export { first_name_1 as first_name };
        let last_name_1: string;
        export { last_name_1 as last_name };
        export let phone: string;
        let created_at_3: string;
        export { created_at_3 as created_at };
    }
    namespace AttendanceScalarFieldEnum {
        let id_9: string;
        export { id_9 as id };
        let student_id_1: string;
        export { student_id_1 as student_id };
        export let attendance_date: string;
        let status_1: string;
        export { status_1 as status };
        export let session_type: string;
        export let remarks: string;
        export let check_in_time: string;
        export let check_out_time: string;
        let created_at_4: string;
        export { created_at_4 as created_at };
        let updated_at_3: string;
        export { updated_at_3 as updated_at };
    }
    namespace PerformanceScalarFieldEnum {
        let id_10: string;
        export { id_10 as id };
        let student_id_2: string;
        export { student_id_2 as student_id };
        let match_type_1: string;
        export { match_type_1 as match_type };
        export let runs: string;
        let wickets_1: string;
        export { wickets_1 as wickets };
        export let fitness_score: string;
        let remarks_1: string;
        export { remarks_1 as remarks };
        export let performance_date: string;
        let created_at_5: string;
        export { created_at_5 as created_at };
    }
    namespace AnnouncementScalarFieldEnum {
        let id_11: string;
        export { id_11 as id };
        export let admin_id: string;
        export let title: string;
        export let content: string;
        export let priority: string;
        export let target_audience: string;
        let created_at_6: string;
        export { created_at_6 as created_at };
        let updated_at_4: string;
        export { updated_at_4 as updated_at };
    }
    namespace FormImportScalarFieldEnum {
        let id_12: string;
        export { id_12 as id };
        let title_1: string;
        export { title_1 as title };
        export let data: string;
        export let isVisible: string;
        let createdAt_1: string;
        export { createdAt_1 as createdAt };
        export let updatedAt: string;
    }
    namespace FeedbackScalarFieldEnum {
        let id_13: string;
        export { id_13 as id };
        let student_id_3: string;
        export { student_id_3 as student_id };
        let admin_id_1: string;
        export { admin_id_1 as admin_id };
        let content_1: string;
        export { content_1 as content };
        let created_at_7: string;
        export { created_at_7 as created_at };
    }
    namespace ScheduleScalarFieldEnum {
        let id_14: string;
        export { id_14 as id };
        let admin_id_2: string;
        export { admin_id_2 as admin_id };
        let title_2: string;
        export { title_2 as title };
        export let description: string;
        export let schedule_date: string;
        export let type: string;
        let created_at_8: string;
        export { created_at_8 as created_at };
    }
    namespace SortOrder {
        let asc: string;
        let desc: string;
    }
    namespace NullsOrder {
        let first: string;
        let last: string;
    }
    namespace ModelName {
        let User: string;
        let AuditLog: string;
        let Student: string;
        let Match: string;
        let MatchSquad: string;
        let Inning: string;
        let Over: string;
        let Ball: string;
        let Admin: string;
        let Attendance: string;
        let Performance: string;
        let Announcement: string;
        let FormImport: string;
        let Feedback: string;
        let Schedule: string;
    }
}
export const $Enums: {};
export namespace Prisma {
    export namespace prismaVersion {
        let client: string;
        let engine: string;
    }
    export function PrismaClientKnownRequestError(): never;
    export function PrismaClientUnknownRequestError(): never;
    export function PrismaClientRustPanicError(): never;
    export function PrismaClientInitializationError(): never;
    export function PrismaClientValidationError(): never;
    export function NotFoundError(): never;
    export { Decimal };
    /**
     * Re-export of sql-template-tag
     */
    export function sql(): never;
    export function empty(): never;
    export function join(): never;
    export function raw(): never;
    export let validator: typeof Public.validator;
    /**
    * Extensions
    */
    export function getExtensionContext(): never;
    export function defineExtension(): never;
    export let DbNull: {
        _getNamespace(): string;
        _getName(): string;
        toString(): string;
    };
    export let JsonNull: {
        _getNamespace(): string;
        _getName(): string;
        toString(): string;
    };
    export let AnyNull: {
        _getNamespace(): string;
        _getName(): string;
        toString(): string;
    };
    export namespace NullTypes {
        let DbNull_1: {
            new (arg?: symbol): {
                _getNamespace(): string;
                _getName(): string;
                toString(): string;
            };
        };
        export { DbNull_1 as DbNull };
        let JsonNull_1: {
            new (arg?: symbol): {
                _getNamespace(): string;
                _getName(): string;
                toString(): string;
            };
        };
        export { JsonNull_1 as JsonNull };
        let AnyNull_1: {
            new (arg?: symbol): {
                _getNamespace(): string;
                _getName(): string;
                toString(): string;
            };
        };
        export { AnyNull_1 as AnyNull };
    }
}
/**
 * This is a stub Prisma Client that will error at runtime if called.
 */
export class PrismaClient {
}
import { Decimal } from "./runtime/index-browser.js";
import { Public } from "./runtime/index-browser.js";
