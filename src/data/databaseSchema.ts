import { Module } from '../types/database';

export const databaseModules: Module[] = [

  // ─────────────────────────────────────────────────────────────────────────
  // 1️⃣  CORE HR & EMPLOYEE PROFILE
  // Manages employee master data, organizational level, working schedules,
  // and employee-related documents and emergency information.
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'core-hr',
    name: 'Employee Management',
    icon: '👥',
    tables: [
      {
        name: 'EMPLOYEES',
        columns: [
          { name: 'employee_id',       type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
          { name: 'first_name',        type: 'VARCHAR2(50)',       constraints: 'NOT NULL' },
          { name: 'last_name',         type: 'VARCHAR2(50)',       constraints: 'NOT NULL' },
          { name: 'email',             type: 'VARCHAR2(100)',      constraints: 'NOT NULL, UNIQUE' },
          { name: 'phone',             type: 'VARCHAR2(20)' },
          { name: 'date_of_birth',     type: 'DATE' },
          { name: 'gender',            type: 'VARCHAR2(20)' },
          { name: 'hire_date',         type: 'DATE',              constraints: 'NOT NULL' },
          { name: 'termination_date',  type: 'DATE' },
          { name: 'employment_status', type: 'VARCHAR2(20)',       constraints: 'CHECK: ACTIVE/TERMINATED/SUSPENDED' },
          { name: 'employment_type',   type: 'VARCHAR2(20)',       constraints: 'CHECK: FULL_TIME/PART_TIME/CONTRACT' },
          { name: 'office_code',       type: 'VARCHAR2(10)',       constraints: 'NOT NULL', isForeignKey: true },
          { name: 'manager_id',        type: 'NUMBER',            isForeignKey: true },
          { name: 'nationality',       type: 'VARCHAR2(50)' },
          { name: 'ssn',               type: 'VARCHAR2(50)' },
          { name: 'is_active',         type: 'NUMBER(1)',          constraints: 'DEFAULT 1' },
        ],
      },
      {
        name: 'JOB_GRADES',
        columns: [
          { name: 'grade_id',      type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
          { name: 'grade_name',    type: 'VARCHAR2(50)',       constraints: 'NOT NULL' },
          { name: 'min_salary',    type: 'NUMBER(15,2)',       constraints: 'NOT NULL' },
          { name: 'max_salary',    type: 'NUMBER(15,2)',       constraints: 'NOT NULL' },
          { name: 'currency_code', type: 'VARCHAR2(3)',        constraints: 'NOT NULL', isForeignKey: true },
          { name: 'level_number',  type: 'NUMBER' },
          { name: 'is_active',     type: 'NUMBER(1)',          constraints: 'DEFAULT 1' },
        ],
      },
      {
        name: 'EMERGENCY_CONTACTS',
        columns: [
          { name: 'contact_id',   type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
          { name: 'employee_id',  type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
          { name: 'contact_name', type: 'VARCHAR2(100)',      constraints: 'NOT NULL' },
          { name: 'relationship', type: 'VARCHAR2(50)' },
          { name: 'phone',        type: 'VARCHAR2(20)',       constraints: 'NOT NULL' },
          { name: 'email',        type: 'VARCHAR2(100)' },
          { name: 'address',      type: 'VARCHAR2(255)' },
          { name: 'is_primary',   type: 'NUMBER(1)',          constraints: 'DEFAULT 0' },
        ],
      },
      {
        name: 'DOCUMENTS',
        columns: [
          { name: 'document_id',     type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
          { name: 'employee_id',     type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
          { name: 'document_type',   type: 'VARCHAR2(50)' },
          { name: 'document_number', type: 'VARCHAR2(100)' },
          { name: 'issue_date',      type: 'DATE' },
          { name: 'expiry_date',     type: 'DATE' },
          { name: 'file_path',       type: 'BFILE' },
          { name: 'is_active',       type: 'NUMBER(1)',          constraints: 'DEFAULT 1' },
        ],
      },
      
      {
        name: 'EMPLOYEE_POSITIONS',
        columns: [
          { name: 'assignment_id',  type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
          { name: 'employee_id',    type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
          { name: 'position_code',  type: 'VARCHAR2(20)',       constraints: 'NOT NULL', isForeignKey: true },
          { name: 'manager_id',     type: 'NUMBER',            isForeignKey: true },
          { name: 'effective_from', type: 'DATE',              constraints: 'NOT NULL, UNIQUE(employee_id, position_code, effective_from)' },
          { name: 'effective_to',   type: 'DATE' },
          { name: 'is_current',     type: 'NUMBER(1)',          constraints: 'DEFAULT 1' },
          { name: 'assignment_type',type: 'VARCHAR2(20)' },
          { name: 'change_reason',  type: 'VARCHAR2(200)' },
        ],
      },
      {
        name: 'PROMOTIONS',
        columns: [
          { name: 'promotion_id',       type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
          { name: 'employee_id',        type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
          { name: 'from_position_code', type: 'VARCHAR2(20)',       constraints: 'NOT NULL', isForeignKey: true },
          { name: 'to_position_code',   type: 'VARCHAR2(20)',       constraints: 'NOT NULL', isForeignKey: true },
          { name: 'from_grade_id',      type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
          { name: 'to_grade_id',        type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
          { name: 'effective_date',     type: 'DATE',              constraints: 'NOT NULL' },
          { name: 'reason',             type: 'VARCHAR2(255)' },
          { name: 'approved_by',        type: 'NUMBER',            isForeignKey: true },
          { name: 'approved_at',        type: 'TIMESTAMP' },
          { name: 'salary_increase',    type: 'NUMBER(15,2)' },
        ],
      },
      {
        name: 'EMPLOYEE_SCHEDULES',
        columns: [
          { name: 'assignment_id',  type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
          { name: 'employee_id',    type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
          { name: 'schedule_id',    type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
          { name: 'effective_from', type: 'DATE',              constraints: 'NOT NULL' },
          { name: 'effective_to',   type: 'DATE' },
          { name: 'is_current',     type: 'NUMBER(1)',          constraints: 'DEFAULT 1' },
        ],
      },
      {
        name: 'DEPARTMENTS',
        columns: [
          { name: 'department_code',        type: 'VARCHAR2(20)',  isPrimaryKey: true },
          { name: 'department_name',        type: 'VARCHAR2(100)', constraints: 'NOT NULL' },
          { name: 'parent_department_code', type: 'VARCHAR2(20)',  isForeignKey: true },
          { name: 'country_code',           type: 'VARCHAR2(2)',   isForeignKey: true },
          { name: 'head_of_department',     type: 'NUMBER',        isForeignKey: true },
          { name: 'is_active',              type: 'NUMBER(1)',      constraints: 'DEFAULT 1' },
        ],
      },
      {
        name: 'POSITIONS',
        columns: [
          { name: 'position_code',            type: 'VARCHAR2(20)',  isPrimaryKey: true },
          { name: 'position_title',           type: 'VARCHAR2(100)', constraints: 'NOT NULL' },
          { name: 'department_code',          type: 'VARCHAR2(20)',  constraints: 'NOT NULL', isForeignKey: true },
          { name: 'grade_id',                 type: 'NUMBER',        constraints: 'NOT NULL', isForeignKey: true },
          { name: 'reports_to_position_code', type: 'VARCHAR2(20)',  isForeignKey: true },
          { name: 'max_occupants',            type: 'NUMBER',        constraints: 'DEFAULT 1' },
          { name: 'job_description',          type: 'VARCHAR2(255)' },
          { name: 'is_active',                type: 'NUMBER(1)',      constraints: 'DEFAULT 1' },
        ],
      },
    ],
  },

// ─────────────────────────────────────────────────────────────────────────
  // ATTENDANCE & LEAVE MANAGEMENT
  // Handles working schedules, leave accumulation logic,
  // and public holiday integration.
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'attendance-leave',
    name: 'Attendance & Leave Management',
    icon: '⏰',
    tables: [
      {
        name: 'WORK_SCHEDULES',
        columns: [
          { name: 'schedule_id',   type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
          { name: 'schedule_name', type: 'VARCHAR2(100)',      constraints: 'NOT NULL' },
          { name: 'start_time',    type: 'DATE',              constraints: 'NOT NULL' },
          { name: 'end_time',      type: 'DATE',              constraints: 'NOT NULL' },
          { name: 'break_minutes', type: 'NUMBER',            constraints: 'DEFAULT 60' },
          { name: 'days_of_week',  type: 'CLOB',              constraints: 'JSON' },
          { name: 'office_code',   type: 'VARCHAR2(10)',       isForeignKey: true },
          { name: 'is_active',     type: 'NUMBER(1)',          constraints: 'DEFAULT 1' },
        ],
      },
      {
        name: 'ATTENDANCE_DAILY',
        columns: [
          { name: 'attendance_id',   type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
          { name: 'employee_id',     type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
          { name: 'attendance_date', type: 'DATE',              constraints: 'NOT NULL' },
          { name: 'check_in_time',   type: 'DATE' },
          { name: 'check_out_time',  type: 'DATE' },
          { name: 'break_minutes',   type: 'NUMBER',            constraints: 'DEFAULT 0' },
          { name: 'worked_minutes',  type: 'NUMBER',            constraints: 'NOT NULL' },
          { name: 'status',          type: 'VARCHAR2(20)' },
          { name: 'office_code',     type: 'VARCHAR2(10)',       isForeignKey: true },
          { name: 'remarks',         type: 'VARCHAR2(255)' },
        ],
      },
      {
        name: 'OVERTIME_RECORDS',
        columns: [
          { name: 'overtime_id',      type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
          { name: 'employee_id',      type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
          { name: 'attendance_id',    type: 'NUMBER',            isForeignKey: true },
          { name: 'overtime_minutes', type: 'NUMBER',            constraints: 'NOT NULL' },
          { name: 'overtime_type',    type: 'VARCHAR2(20)' },
          { name: 'overtime_date',    type: 'DATE' },
          { name: 'status',           type: 'VARCHAR2(20)' },
          { name: 'approved_by',      type: 'NUMBER',            isForeignKey: true },
          { name: 'approved_at',      type: 'TIMESTAMP' },
        ],
      },
      {
        name: 'LEAVE_TYPES',
        columns: [
          { name: 'leave_type_id',    type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
          { name: 'leave_name',       type: 'VARCHAR2(100)',      constraints: 'NOT NULL' },
          { name: 'country_code',     type: 'VARCHAR2(2)',        isForeignKey: true },
          { name: 'accrual_frequency',type: 'VARCHAR2(20)' },
          { name: 'max_days_per_year',type: 'NUMBER(5,2)' },
          { name: 'is_paid',          type: 'NUMBER(1)',          constraints: 'DEFAULT 1' },
          { name: 'requires_approval',type: 'NUMBER(1)',          constraints: 'DEFAULT 1' },
          { name: 'is_active',        type: 'NUMBER(1)',          constraints: 'DEFAULT 1' },
        ],
      },
      {
        name: 'LEAVE_REQUESTS',
        columns: [
          { name: 'request_id',      type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
          { name: 'employee_id',     type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
          { name: 'leave_type_id',   type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
          { name: 'start_date',      type: 'DATE',              constraints: 'NOT NULL' },
          { name: 'end_date',        type: 'DATE',              constraints: 'NOT NULL' },
          { name: 'total_days',      type: 'NUMBER(5,2)',        constraints: 'NOT NULL' },
          { name: 'reason',          type: 'VARCHAR2(255)' },
          { name: 'status',          type: 'VARCHAR2(20)',       constraints: 'CHECK: pending/approved/rejected/cancelled' },
          { name: 'approved_by',     type: 'NUMBER',            isForeignKey: true },
          { name: 'approved_at',     type: 'TIMESTAMP' },
          { name: 'rejection_reason',type: 'VARCHAR2(255)' },
        ],
      },
      {
        name: 'LEAVE_BALANCES',
        columns: [
          { name: 'balance_id',      type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
          { name: 'employee_id',     type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
          { name: 'leave_type_id',   type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
          { name: 'year',            type: 'NUMBER',            constraints: 'NOT NULL' },
          { name: 'entitled_days',   type: 'NUMBER(5,2)',        constraints: 'NOT NULL' },
          { name: 'used_days',       type: 'NUMBER(5,2)',        constraints: 'DEFAULT 0' },
          { name: 'remaining_days',  type: 'NUMBER(5,2)' },
          { name: 'carried_forward', type: 'NUMBER(5,2)',        constraints: 'DEFAULT 0' },
        ],
      },
      {
        name: 'LEAVE_ACCRUAL_RULES',
        columns: [
          { name: 'rule_id',            type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
          { name: 'leave_type_id',      type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
          { name: 'country_code',       type: 'VARCHAR2(2)',        isForeignKey: true },
          { name: 'job_grade_id',       type: 'NUMBER',            isForeignKey: true },
          { name: 'accrual_frequency',  type: 'VARCHAR2(20)',       constraints: 'NOT NULL' },
          { name: 'accrual_amount',     type: 'NUMBER(5,2)',        constraints: 'NOT NULL' },
          { name: 'max_balance',        type: 'NUMBER(5,2)' },
          { name: 'carry_forward_limit',type: 'NUMBER(5,2)' },
          { name: 'effective_from',     type: 'DATE',              constraints: 'NOT NULL' },
        ],
      },
      {
        name: 'HOLIDAYS',
        columns: [
          { name: 'holiday_id',   type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
          { name: 'holiday_name', type: 'VARCHAR2(100)',      constraints: 'NOT NULL' },
          { name: 'holiday_date', type: 'DATE',              constraints: 'NOT NULL' },
          { name: 'country_code', type: 'VARCHAR2(2)',        isForeignKey: true },
          { name: 'office_code',  type: 'VARCHAR2(10)',       isForeignKey: true },
          { name: 'is_mandatory', type: 'NUMBER(1)',          constraints: 'DEFAULT 1' },
          { name: 'description',  type: 'VARCHAR2(255)' },
        ],
      },
    ],
  },

  
  // ─────────────────────────────────────────────────────────────────────────
  // 3️⃣  PAYROLL & TAX ENGINE
  // Payroll calculations are fully handled at database level using tax
  // rules, brackets, and employee-specific tax configurations.
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'payroll-tax',
    name: 'Payroll Processing',
    icon: '💰',
    tables: [
      {
        name: 'PAYROLL_RUNS',
        columns: [
          { name: 'payroll_run_id',   type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
          { name: 'pay_period_start', type: 'DATE',              constraints: 'NOT NULL' },
          { name: 'pay_period_end',   type: 'DATE',              constraints: 'NOT NULL' },
          { name: 'payment_date',     type: 'DATE',              constraints: 'NOT NULL' },
          { name: 'office_code',      type: 'VARCHAR2(10)',       isForeignKey: true },
          { name: 'status',           type: 'VARCHAR2(20)',       constraints: 'CHECK: draft/processing/approved/paid' },
          { name: 'processed_by',     type: 'NUMBER',            isForeignKey: true },
          { name: 'processed_at',     type: 'TIMESTAMP' },
          { name: 'total_amount',     type: 'NUMBER(15,2)' },
          { name: 'currency_code',    type: 'VARCHAR2(3)',        constraints: 'NOT NULL', isForeignKey: true },
          { name: 'created_at',       type: 'TIMESTAMP',          constraints: 'DEFAULT CURRENT_TIMESTAMP' },
        ],
      },
      {
        name: 'PAYROLL_DETAILS',
        columns: [
          { name: 'detail_id',         type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
          { name: 'payroll_run_id',    type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
          { name: 'employee_id',       type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
          { name: 'component_id',      type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
          { name: 'calculated_amount', type: 'NUMBER(15,2)',       constraints: 'NOT NULL' },
          { name: 'gross_pay',         type: 'NUMBER(15,2)',       constraints: 'NOT NULL' },
          { name: 'total_deductions',  type: 'NUMBER(15,2)',       constraints: 'NOT NULL' },
          { name: 'net_pay',           type: 'NUMBER(15,2)',       constraints: 'NOT NULL' },
          { name: 'currency_code',     type: 'VARCHAR2(3)',        constraints: 'NOT NULL', isForeignKey: true },
          { name: 'payment_method',    type: 'VARCHAR2(20)' },
          { name: 'payment_status',    type: 'VARCHAR2(20)' },
        ],
      },
      {
        name: 'EMPLOYEE_TAX_INFO',
        columns: [
          { name: 'tax_info_id',   type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
          { name: 'employee_id',   type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
          { name: 'country_code',  type: 'VARCHAR2(2)',        constraints: 'NOT NULL', isForeignKey: true },
          { name: 'tax_id_number', type: 'VARCHAR2(50)' },
          { name: 'tax_status',    type: 'VARCHAR2(20)' },
          { name: 'dependents',    type: 'NUMBER',            constraints: 'DEFAULT 0' },
          { name: 'tax_year',      type: 'NUMBER',            constraints: 'NOT NULL' },
          { name: 'is_active',     type: 'NUMBER(1)',          constraints: 'DEFAULT 1' },
        ],
      },
      {
        name: 'TAX_RULES',
        columns: [
          { name: 'rule_id',      type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
          { name: 'country_code', type: 'VARCHAR2(2)',        constraints: 'NOT NULL', isForeignKey: true },
          { name: 'rule_name',    type: 'VARCHAR2(100)',      constraints: 'NOT NULL' },
          { name: 'tax_year',     type: 'NUMBER',            constraints: 'NOT NULL' },
          { name: 'rule_type',    type: 'VARCHAR2(50)',       constraints: 'NOT NULL' },
          { name: 'is_active',    type: 'NUMBER(1)',          constraints: 'DEFAULT 1' },
        ],
      },
      {
        name: 'TAX_BRACKETS',
        columns: [
          { name: 'bracket_id',    type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
          { name: 'rule_id',       type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
          { name: 'country_code',  type: 'VARCHAR2(2)',        constraints: 'NOT NULL', isForeignKey: true },
          { name: 'tax_year',      type: 'NUMBER',            constraints: 'NOT NULL' },
          { name: 'income_min',    type: 'NUMBER(15,2)',       constraints: 'NOT NULL' },
          { name: 'income_max',    type: 'NUMBER(15,2)' },
          { name: 'tax_rate',      type: 'NUMBER(5,4)',        constraints: 'NOT NULL' },
          { name: 'fixed_amount',  type: 'NUMBER(15,2)' },
          { name: 'effective_from',type: 'DATE' },
          { name: 'effective_to',  type: 'DATE' },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // COMPENSATION & SALARY STRUCTURE
  // Instead of a fixed salary field, a flexible salary component system
  // allows structured breakdowns and historical tracking of changes.
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'compensation',
    name: 'Compensation & Salary Structure',
    icon: '💎',
    tables: [
      {
        name: 'SALARY_COMPONENTS',
        columns: [
          { name: 'component_id',       type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
          { name: 'component_name',     type: 'VARCHAR2(100)',      constraints: 'NOT NULL' },
          { name: 'component_type',     type: 'VARCHAR2(20)',       constraints: 'NOT NULL, CHECK: fixed/variable/deduction' },
          { name: 'calculation_method', type: 'VARCHAR2(20)' },
          { name: 'is_taxable',         type: 'NUMBER(1)',          constraints: 'DEFAULT 1' },
          { name: 'country_code',       type: 'VARCHAR2(2)',        isForeignKey: true },
          { name: 'is_active',          type: 'NUMBER(1)',          constraints: 'DEFAULT 1' },
        ],
      },
      {
        name: 'EMPLOYEE_COMPENSATION',
        columns: [
          { name: 'compensation_id', type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
          { name: 'employee_id',     type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
          { name: 'component_id',    type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
          { name: 'amount',          type: 'NUMBER(15,2)',       constraints: 'NOT NULL, >= 0' },
          { name: 'currency_code',   type: 'VARCHAR2(3)',        constraints: 'NOT NULL', isForeignKey: true },
          { name: 'effective_from',  type: 'DATE',              constraints: 'NOT NULL' },
          { name: 'effective_to',    type: 'DATE' },
          { name: 'is_current',      type: 'NUMBER(1)',          constraints: 'DEFAULT 1' },
          { name: 'change_reason',   type: 'VARCHAR2(255)' },
        ],
      },
      {
        name: 'COMPENSATION_HISTORY',
        columns: [
          { name: 'history_id',    type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
          { name: 'employee_id',   type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
          { name: 'component_id',  type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
          { name: 'old_amount',    type: 'NUMBER(15,2)' },
          { name: 'new_amount',    type: 'NUMBER(15,2)',       constraints: 'NOT NULL' },
          { name: 'change_date',   type: 'DATE',              constraints: 'NOT NULL' },
          { name: 'change_reason', type: 'VARCHAR2(255)' },
          { name: 'approved_by',   type: 'VARCHAR2(100)' },
        ],
      },
      
      
    ],
  },

  
  // ─────────────────────────────────────────────────────────────────────────
  // 5️⃣  PERFORMANCE & CAREER MANAGEMENT
  // Supports structured employee evaluation cycles and promotion tracking,
  // linking career progression with compensation adjustments.
  // ─────────────────────────────────────────────────────────────────────────
  // {
  //   id: 'performance',
  //   name: 'Performance & Career Management',
  //   icon: '📈',
  //   tables: [
      // {
      //   name: 'APPRAISAL_CYCLES',
      //   columns: [
      //     { name: 'cycle_id',    type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
      //     { name: 'cycle_name',  type: 'VARCHAR2(100)',      constraints: 'NOT NULL' },
      //     { name: 'start_date',  type: 'DATE',              constraints: 'NOT NULL' },
      //     { name: 'end_date',    type: 'DATE',              constraints: 'NOT NULL' },
      //     { name: 'status',      type: 'VARCHAR2(20)',       constraints: 'CHECK: planning/active/completed' },
      //     { name: 'office_code', type: 'VARCHAR2(10)',       isForeignKey: true },
      //     { name: 'is_active',   type: 'NUMBER(1)',          constraints: 'DEFAULT 1' },
      //   ],
      // },
      // {
      //   name: 'APPRAISALS',
      //   columns: [
      //     { name: 'appraisal_id',     type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
      //     { name: 'employee_id',      type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
      //     { name: 'cycle_id',         type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
      //     { name: 'reviewer_id',      type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
      //     { name: 'review_date',      type: 'DATE' },
      //     { name: 'overall_rating',   type: 'NUMBER(3,2)',        constraints: 'CHECK: BETWEEN 1 AND 5' },
      //     { name: 'status',           type: 'VARCHAR2(20)',       constraints: 'CHECK: draft/submitted/approved' },
      //     { name: 'manager_comments', type: 'VARCHAR2(255)' },
      //     { name: 'submitted_at',     type: 'TIMESTAMP' },
      //     { name: 'approved_at',      type: 'TIMESTAMP' },
      //   ],
      // },
  //     {
  //       name: 'PROMOTIONS',
  //       columns: [
  //         { name: 'promotion_id',       type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
  //         { name: 'employee_id',        type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
  //         { name: 'from_position_code', type: 'VARCHAR2(20)',       constraints: 'NOT NULL', isForeignKey: true },
  //         { name: 'to_position_code',   type: 'VARCHAR2(20)',       constraints: 'NOT NULL', isForeignKey: true },
  //         { name: 'from_grade_id',      type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
  //         { name: 'to_grade_id',        type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
  //         { name: 'effective_date',     type: 'DATE',              constraints: 'NOT NULL' },
  //         { name: 'reason',             type: 'VARCHAR2(255)' },
  //         { name: 'approved_by',        type: 'NUMBER',            isForeignKey: true },
  //         { name: 'approved_at',        type: 'TIMESTAMP' },
  //         { name: 'salary_increase',    type: 'NUMBER(15,2)' },
  //       ],
  //     },
  //   ],
  // },

  // ─────────────────────────────────────────────────────────────────────────
  // 6️⃣  BENEFITS MANAGEMENT
  // Benefits are structured by type and assigned to employees,
  // allowing flexibility across offices and countries.
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'benefits',
    name: 'Benefits Management',
    icon: '🎁',
    tables: [
      {
        name: 'BENEFIT_TYPES',
        columns: [
          { name: 'benefit_id',       type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
          { name: 'benefit_code',     type: 'VARCHAR2(20)',       constraints: 'NOT NULL, UNIQUE' },
          { name: 'benefit_name',     type: 'VARCHAR2(100)',      constraints: 'NOT NULL' },
          { name: 'benefit_category', type: 'VARCHAR2(50)' },
          { name: 'country_code',     type: 'VARCHAR2(2)',        isForeignKey: true },
          { name: 'is_taxable',       type: 'NUMBER(1)',          constraints: 'DEFAULT 0' },
          { name: 'is_active',        type: 'NUMBER(1)',          constraints: 'DEFAULT 1' },
          { name: 'description',      type: 'VARCHAR2(255)' },
        ],
      },
      {
        name: 'EMPLOYEE_BENEFITS',
        columns: [
          { name: 'enrollment_id',         type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
          { name: 'employee_id',           type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
          { name: 'benefit_id',            type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
          { name: 'enrollment_date',       type: 'DATE',              constraints: 'NOT NULL' },
          { name: 'termination_date',      type: 'DATE' },
          { name: 'coverage_amount',       type: 'NUMBER(15,2)' ,constraints: 'DEFAULT 0'},
          { name: 'employee_contribution', type: 'NUMBER(10,2)',constraints: 'DEFAULT 0' },
          { name: 'employer_contribution', type: 'NUMBER(10,2)',constraints: 'DEFAULT 0' },
          { name: 'status',                type: 'VARCHAR2(20)',       constraints: 'CHECK: active/terminated/suspended' },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 7️⃣  RECRUITMENT
  // Supports the hiring pipeline from job opening creation
  // to candidate tracking.
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'recruitment',
    name: 'Recruitment',
    icon: '📝',
    tables: [
      {
        name: 'JOB_REQUISITIONS',
        columns: [
          { name: 'requisition_id', type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
          { name: 'position_code',  type: 'VARCHAR2(20)',       constraints: 'NOT NULL', isForeignKey: true },
          { name: 'department_code',type: 'VARCHAR2(20)',       constraints: 'NOT NULL', isForeignKey: true },
          { name: 'requested_by',   type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
          { name: 'request_date',   type: 'DATE',              constraints: 'NOT NULL' },
          { name: 'approved_by',    type: 'NUMBER',            isForeignKey: true },
          { name: 'approved_date',  type: 'DATE' },
          { name: 'status',         type: 'VARCHAR2(20)',       constraints: 'CHECK: open/filled/cancelled/on_hold' },
          { name: 'priority',       type: 'VARCHAR2(20)',       constraints: 'CHECK: high/medium/low' },
        ],
      },
      {
        name: 'CANDIDATES',
        columns: [
          { name: 'candidate_id',        type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
          { name: 'requisition_id',      type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
          { name: 'candidate_name',      type: 'VARCHAR2(100)',      constraints: 'NOT NULL' },
          { name: 'email',               type: 'VARCHAR2(100)',      constraints: 'NOT NULL' },
          { name: 'phone',               type: 'VARCHAR2(20)' },
          { name: 'application_date',    type: 'DATE',              constraints: 'NOT NULL' },
          { name: 'status',              type: 'VARCHAR2(20)',       constraints: 'CHECK: applied/screening/interviewed/offered/hired/rejected' },
          { name: 'offer_date',          type: 'DATE' },
          { name: 'hire_date',           type: 'DATE' },
          { name: 'hired_as_employee_id',type: 'NUMBER',            isForeignKey: true },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 8️⃣  TASK & WORKFLOW MANAGEMENT
  // Enables internal workflow tracking and operational task assignment
  // within the HR department.
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'tasks',
    name: 'Task & Workflow Management',
    icon: '✅',
    tables: [
      {
        name: 'TASKS',
        columns: [
          { name: 'task_id',           type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
          { name: 'task_title',        type: 'VARCHAR2(200)',      constraints: 'NOT NULL' },
          { name: 'task_description',  type: 'VARCHAR2(255)' },
          { name: 'department_code',   type: 'VARCHAR2(20)',       isForeignKey: true },
          { name: 'assigned_to',       type: 'NUMBER',            isForeignKey: true },
          { name: 'assigned_by',       type: 'NUMBER',            isForeignKey: true },
          { name: 'parent_task_id',    type: 'NUMBER',            isForeignKey: true },
          { name: 'priority',          type: 'VARCHAR2(20)',       constraints: 'CHECK: low/medium/high/urgent' },
          { name: 'status',            type: 'VARCHAR2(20)',       constraints: 'DEFAULT pending, CHECK: pending/in_progress/completed/cancelled/on_hold' },
          { name: 'due_date',          type: 'DATE' },
          { name: 'start_date',        type: 'DATE' },
          { name: 'completion_date',   type: 'DATE' },
          { name: 'estimated_minutes', type: 'NUMBER' },
          { name: 'actual_minutes',    type: 'NUMBER' },
          { name: 'is_active',         type: 'NUMBER(1)',          constraints: 'DEFAULT 1' },
          { name: 'created_at',        type: 'TIMESTAMP',          constraints: 'DEFAULT CURRENT_TIMESTAMP' },
          { name: 'updated_at',        type: 'TIMESTAMP' },
        ],
      },
      {
        name: 'TASK_HISTORY',
        columns: [
          { name: 'history_id',   type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
          { name: 'task_id',      type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
          { name: 'old_status',   type: 'VARCHAR2(20)' },
          { name: 'new_status',   type: 'VARCHAR2(20)' },
          { name: 'old_assignee', type: 'NUMBER' },
          { name: 'new_assignee', type: 'NUMBER' },
          { name: 'changed_by',   type: 'NUMBER',            isForeignKey: true },
          { name: 'changed_at',   type: 'TIMESTAMP',          constraints: 'DEFAULT CURRENT_TIMESTAMP' },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 9️⃣  REFERENCE & INFRASTRUCTURE
  // Not a business module — these foundational tables support the entire
  // system, providing internationalization and multi-office scalability.
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'reference',
    name: 'Reference & Infrastructure',
    icon: '⚙️',
    tables: [
      {
        name: 'COUNTRIES',
        columns: [
          { name: 'country_code',  type: 'VARCHAR2(2)',   isPrimaryKey: true },
          { name: 'country_name',  type: 'VARCHAR2(100)', constraints: 'NOT NULL' },
          { name: 'currency_code', type: 'VARCHAR2(3)',   isForeignKey: true },
          { name: 'date_format',   type: 'VARCHAR2(20)' },
          { name: 'timezone',      type: 'VARCHAR2(50)' },
          { name: 'is_active',     type: 'NUMBER(1)',     constraints: 'DEFAULT 1' },
        ],
      },
      {
        name: 'CURRENCIES',
        columns: [
          { name: 'currency_code',   type: 'VARCHAR2(3)',  isPrimaryKey: true },
          { name: 'currency_name',   type: 'VARCHAR2(50)', constraints: 'NOT NULL' },
          { name: 'currency_symbol', type: 'VARCHAR2(5)' },
          { name: 'is_active',       type: 'NUMBER(1)',    constraints: 'DEFAULT 1' },
        ],
      },
      {
        name: 'EXCHANGE_RATES',
        columns: [
          { name: 'rate_id',            type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
          { name: 'from_currency_code', type: 'VARCHAR2(3)',        constraints: 'NOT NULL', isForeignKey: true },
          { name: 'to_currency_code',   type: 'VARCHAR2(3)',        constraints: 'NOT NULL', isForeignKey: true },
          { name: 'rate',               type: 'NUMBER(12,6)',       constraints: 'NOT NULL, > 0' },
          { name: 'effective_date',     type: 'DATE',              constraints: 'NOT NULL' },
          { name: 'source',             type: 'VARCHAR2(50)' },
        ],
      },
      {
        name: 'OFFICES',
        columns: [
          { name: 'office_code',     type: 'VARCHAR2(10)',  isPrimaryKey: true },
          { name: 'office_name',     type: 'VARCHAR2(100)', constraints: 'NOT NULL' },
          { name: 'country_code',    type: 'VARCHAR2(2)',   constraints: 'NOT NULL', isForeignKey: true },
          { name: 'city',            type: 'VARCHAR2(100)' },
          { name: 'address',         type: 'CLOB' },
          { name: 'timezone',        type: 'VARCHAR2(50)' },
          { name: 'is_headquarters', type: 'NUMBER(1)',     constraints: 'DEFAULT 0' },
          { name: 'is_active',       type: 'NUMBER(1)',     constraints: 'DEFAULT 1' },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 🔟  SECURITY & AUDIT
  // Access control and auditing enforced at the database level
  // to ensure compliance and traceability.
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'security-audit',
    name: 'Security & Audit',
    icon: '🔐',
    tables: [
      {
        name: 'ROLES',
        columns: [
          { name: 'role_id',     type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
          { name: 'role_name',   type: 'VARCHAR2(50)',       constraints: 'NOT NULL, UNIQUE' },
          { name: 'description', type: 'VARCHAR2(255)' },
          { name: 'is_active',   type: 'NUMBER(1)',          constraints: 'DEFAULT 1' },
        ],
      },
      {
        name: 'PERMISSIONS',
        columns: [
          { name: 'permission_id',  type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
          { name: 'permission_name',type: 'VARCHAR2(100)',      constraints: 'NOT NULL, UNIQUE' },
          { name: 'module',         type: 'VARCHAR2(50)',       constraints: 'NOT NULL' },
          { name: 'action',         type: 'VARCHAR2(20)',       constraints: 'NOT NULL' },
          { name: 'description',    type: 'VARCHAR2(255)' },
        ],
      },
      {
        name: 'ROLE_PERMISSIONS',
        columns: [
          { name: 'role_id',       type: 'NUMBER', isPrimaryKey: true, isForeignKey: true },
          { name: 'permission_id', type: 'NUMBER', isPrimaryKey: true, isForeignKey: true },
        ],
      },
      {
        name: 'USER_ROLES',
        columns: [
          { name: 'user_role_id',  type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
          { name: 'employee_id',   type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
          { name: 'role_id',       type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
          { name: 'assigned_date', type: 'DATE',              constraints: 'NOT NULL' },
          { name: 'revoked_date',  type: 'DATE' },
          { name: 'is_active',     type: 'NUMBER(1)',          constraints: 'DEFAULT 1' },
        ],
      },
      {
        name: 'AUDIT_LOGS',
        columns: [
          { name: 'log_id',     type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
          { name: 'table_name', type: 'VARCHAR2(100)',      constraints: 'NOT NULL' },
          { name: 'record_id',  type: 'NUMBER',            constraints: 'NOT NULL' },
          { name: 'action',     type: 'VARCHAR2(20)',       constraints: 'CHECK: INSERT/UPDATE/DELETE' },
          { name: 'old_values', type: 'VARCHAR2(255)' },
          { name: 'new_values', type: 'VARCHAR2(255)' },
          { name: 'changed_by', type: 'NUMBER',            isForeignKey: true },
          { name: 'changed_at', type: 'TIMESTAMP',          constraints: 'DEFAULT SYSTIMESTAMP, NOT NULL' },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 🎓  TRAINING 
  // Employee training programs and professional tracking.
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'training',
    name: 'Training Tracking',
    icon: '🎓',
    tables: [
      {
        name: 'TRAINING_PROGRAMS',
        columns: [
          { name: 'program_id',       type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
          { name: 'program_name',     type: 'VARCHAR2(100)',      constraints: 'NOT NULL' },
          { name: 'program_category', type: 'VARCHAR2(50)' },
          { name: 'duration_hours',   type: 'NUMBER' },
          { name: 'is_mandatory',     type: 'NUMBER(1)',          constraints: 'DEFAULT 0' },
          { name: 'office_code',      type: 'VARCHAR2(10)',       isForeignKey: true },
          { name: 'is_active',        type: 'NUMBER(1)',          constraints: 'DEFAULT 1' },
        ],
      },
      {
        name: 'EMPLOYEE_TRAINING',
        columns: [
          { name: 'training_id',     type: 'NUMBER (IDENTITY)', isPrimaryKey: true },
          { name: 'employee_id',     type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
          { name: 'program_id',      type: 'NUMBER',            constraints: 'NOT NULL', isForeignKey: true },
          { name: 'enrollment_date', type: 'DATE' },
          { name: 'completion_date', type: 'DATE' },
          { name: 'score',           type: 'NUMBER(5,2)' },
          { name: 'status',          type: 'VARCHAR2(20)',       constraints: 'CHECK: enrolled/in_progress/completed/failed' },
          { name: 'deadline',        type: 'DATE' },
        ],
      },
      
    ],
  },
];
