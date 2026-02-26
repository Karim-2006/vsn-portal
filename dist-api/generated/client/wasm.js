"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
Object.defineProperty(exports, "__esModule", { value: true });
const { Decimal, objectEnumValues, makeStrictEnum, Public, getRuntime, skip } = require('./runtime/index-browser.js');
const Prisma = {};
exports.Prisma = Prisma;
exports.$Enums = {};
/**
 * Prisma Client JS version: 5.22.0
 * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
 */
Prisma.prismaVersion = {
    client: "5.22.0",
    engine: "605197351a3c8bdd595af2d2a9bc3025bca48ea2"
};
Prisma.PrismaClientKnownRequestError = () => {
    const runtimeName = getRuntime().prettyName;
    throw new Error(`PrismaClientKnownRequestError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`);
};
Prisma.PrismaClientUnknownRequestError = () => {
    const runtimeName = getRuntime().prettyName;
    throw new Error(`PrismaClientUnknownRequestError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`);
};
Prisma.PrismaClientRustPanicError = () => {
    const runtimeName = getRuntime().prettyName;
    throw new Error(`PrismaClientRustPanicError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`);
};
Prisma.PrismaClientInitializationError = () => {
    const runtimeName = getRuntime().prettyName;
    throw new Error(`PrismaClientInitializationError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`);
};
Prisma.PrismaClientValidationError = () => {
    const runtimeName = getRuntime().prettyName;
    throw new Error(`PrismaClientValidationError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`);
};
Prisma.NotFoundError = () => {
    const runtimeName = getRuntime().prettyName;
    throw new Error(`NotFoundError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`);
};
Prisma.Decimal = Decimal;
/**
 * Re-export of sql-template-tag
 */
Prisma.sql = () => {
    const runtimeName = getRuntime().prettyName;
    throw new Error(`sqltag is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`);
};
Prisma.empty = () => {
    const runtimeName = getRuntime().prettyName;
    throw new Error(`empty is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`);
};
Prisma.join = () => {
    const runtimeName = getRuntime().prettyName;
    throw new Error(`join is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`);
};
Prisma.raw = () => {
    const runtimeName = getRuntime().prettyName;
    throw new Error(`raw is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`);
};
Prisma.validator = Public.validator;
/**
* Extensions
*/
Prisma.getExtensionContext = () => {
    const runtimeName = getRuntime().prettyName;
    throw new Error(`Extensions.getExtensionContext is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`);
};
Prisma.defineExtension = () => {
    const runtimeName = getRuntime().prettyName;
    throw new Error(`Extensions.defineExtension is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`);
};
/**
 * Shorthand utilities for JSON filtering
 */
Prisma.DbNull = objectEnumValues.instances.DbNull;
Prisma.JsonNull = objectEnumValues.instances.JsonNull;
Prisma.AnyNull = objectEnumValues.instances.AnyNull;
Prisma.NullTypes = {
    DbNull: objectEnumValues.classes.DbNull,
    JsonNull: objectEnumValues.classes.JsonNull,
    AnyNull: objectEnumValues.classes.AnyNull
};
/**
 * Enums
 */
exports.Prisma.TransactionIsolationLevel = makeStrictEnum({
    Serializable: 'Serializable'
});
exports.Prisma.UserScalarFieldEnum = {
    id: 'id',
    email: 'email',
    password_hash: 'password_hash',
    role: 'role',
    failed_attempts: 'failed_attempts',
    locked_until: 'locked_until',
    two_factor_secret: 'two_factor_secret',
    two_factor_enabled: 'two_factor_enabled',
    created_at: 'created_at',
    updated_at: 'updated_at'
};
exports.Prisma.AuditLogScalarFieldEnum = {
    id: 'id',
    action: 'action',
    entity: 'entity',
    entityId: 'entityId',
    details: 'details',
    performedBy: 'performedBy',
    createdAt: 'createdAt'
};
exports.Prisma.StudentScalarFieldEnum = {
    id: 'id',
    user_id: 'user_id',
    first_name: 'first_name',
    last_name: 'last_name',
    date_of_birth: 'date_of_birth',
    guardian_name: 'guardian_name',
    guardian_phone: 'guardian_phone',
    player_role: 'player_role',
    medical_info: 'medical_info',
    photo_url: 'photo_url',
    is_active: 'is_active',
    created_at: 'created_at',
    updated_at: 'updated_at',
    batting_style: 'batting_style',
    bowling_style: 'bowling_style'
};
exports.Prisma.MatchScalarFieldEnum = {
    id: 'id',
    date: 'date',
    venue: 'venue',
    match_type: 'match_type',
    status: 'status',
    home_team_name: 'home_team_name',
    away_team_name: 'away_team_name',
    toss_winner: 'toss_winner',
    toss_decision: 'toss_decision',
    winner: 'winner',
    margin: 'margin',
    created_at: 'created_at',
    updated_at: 'updated_at'
};
exports.Prisma.MatchSquadScalarFieldEnum = {
    id: 'id',
    match_id: 'match_id',
    student_id: 'student_id',
    team_side: 'team_side',
    is_captain: 'is_captain',
    is_wicket_keeper: 'is_wicket_keeper'
};
exports.Prisma.InningScalarFieldEnum = {
    id: 'id',
    match_id: 'match_id',
    team_side: 'team_side',
    inning_number: 'inning_number',
    total_runs: 'total_runs',
    wickets: 'wickets',
    overs: 'overs'
};
exports.Prisma.OverScalarFieldEnum = {
    id: 'id',
    inning_id: 'inning_id',
    over_number: 'over_number',
    bowler_name: 'bowler_name'
};
exports.Prisma.BallScalarFieldEnum = {
    id: 'id',
    over_id: 'over_id',
    ball_number: 'ball_number',
    batsman_name: 'batsman_name',
    non_striker_name: 'non_striker_name',
    bowler_name: 'bowler_name',
    runs_scored: 'runs_scored',
    extras: 'extras',
    extra_type: 'extra_type',
    is_wicket: 'is_wicket',
    wicket_type: 'wicket_type',
    dismissed_player_name: 'dismissed_player_name',
    commentary: 'commentary'
};
exports.Prisma.AdminScalarFieldEnum = {
    id: 'id',
    user_id: 'user_id',
    first_name: 'first_name',
    last_name: 'last_name',
    phone: 'phone',
    created_at: 'created_at'
};
exports.Prisma.AttendanceScalarFieldEnum = {
    id: 'id',
    student_id: 'student_id',
    attendance_date: 'attendance_date',
    status: 'status',
    session_type: 'session_type',
    remarks: 'remarks',
    check_in_time: 'check_in_time',
    check_out_time: 'check_out_time',
    created_at: 'created_at',
    updated_at: 'updated_at'
};
exports.Prisma.PerformanceScalarFieldEnum = {
    id: 'id',
    student_id: 'student_id',
    match_type: 'match_type',
    runs: 'runs',
    wickets: 'wickets',
    fitness_score: 'fitness_score',
    remarks: 'remarks',
    performance_date: 'performance_date',
    created_at: 'created_at'
};
exports.Prisma.AnnouncementScalarFieldEnum = {
    id: 'id',
    admin_id: 'admin_id',
    title: 'title',
    content: 'content',
    priority: 'priority',
    target_audience: 'target_audience',
    created_at: 'created_at',
    updated_at: 'updated_at'
};
exports.Prisma.FormImportScalarFieldEnum = {
    id: 'id',
    title: 'title',
    data: 'data',
    isVisible: 'isVisible',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.Prisma.FeedbackScalarFieldEnum = {
    id: 'id',
    student_id: 'student_id',
    admin_id: 'admin_id',
    content: 'content',
    created_at: 'created_at'
};
exports.Prisma.ScheduleScalarFieldEnum = {
    id: 'id',
    admin_id: 'admin_id',
    title: 'title',
    description: 'description',
    schedule_date: 'schedule_date',
    type: 'type',
    created_at: 'created_at'
};
exports.Prisma.SortOrder = {
    asc: 'asc',
    desc: 'desc'
};
exports.Prisma.NullsOrder = {
    first: 'first',
    last: 'last'
};
exports.Prisma.ModelName = {
    User: 'User',
    AuditLog: 'AuditLog',
    Student: 'Student',
    Match: 'Match',
    MatchSquad: 'MatchSquad',
    Inning: 'Inning',
    Over: 'Over',
    Ball: 'Ball',
    Admin: 'Admin',
    Attendance: 'Attendance',
    Performance: 'Performance',
    Announcement: 'Announcement',
    FormImport: 'FormImport',
    Feedback: 'Feedback',
    Schedule: 'Schedule'
};
/**
 * This is a stub Prisma Client that will error at runtime if called.
 */
class PrismaClient {
    constructor() {
        return new Proxy(this, {
            get(target, prop) {
                let message;
                const runtime = getRuntime();
                if (runtime.isEdge) {
                    message = `PrismaClient is not configured to run in ${runtime.prettyName}. In order to run Prisma Client on edge runtime, either:
- Use Prisma Accelerate: https://pris.ly/d/accelerate
- Use Driver Adapters: https://pris.ly/d/driver-adapters
`;
                }
                else {
                    message = 'PrismaClient is unable to run in this browser environment, or has been bundled for the browser (running in `' + runtime.prettyName + '`).';
                }
                message += `
If this is unexpected, please open an issue: https://pris.ly/prisma-prisma-bug-report`;
                throw new Error(message);
            }
        });
    }
}
exports.PrismaClient = PrismaClient;
Object.assign(exports, Prisma);
