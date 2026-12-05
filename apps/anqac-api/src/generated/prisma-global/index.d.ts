
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model AdminUser
 * 
 */
export type AdminUser = $Result.DefaultSelection<Prisma.$AdminUserPayload>
/**
 * Model InstituteRequest
 * 
 */
export type InstituteRequest = $Result.DefaultSelection<Prisma.$InstituteRequestPayload>
/**
 * Model Institute
 * 
 */
export type Institute = $Result.DefaultSelection<Prisma.$InstitutePayload>
/**
 * Model PricingTemplate
 * 
 */
export type PricingTemplate = $Result.DefaultSelection<Prisma.$PricingTemplatePayload>
/**
 * Model PricingInstallment
 * 
 */
export type PricingInstallment = $Result.DefaultSelection<Prisma.$PricingInstallmentPayload>
/**
 * Model GradingScale
 * 
 */
export type GradingScale = $Result.DefaultSelection<Prisma.$GradingScalePayload>
/**
 * Model GradingRule
 * 
 */
export type GradingRule = $Result.DefaultSelection<Prisma.$GradingRulePayload>
/**
 * Model CredentialLookup
 * 
 */
export type CredentialLookup = $Result.DefaultSelection<Prisma.$CredentialLookupPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const AdminRole: {
  SUPER_ADMIN: 'SUPER_ADMIN',
  ADMIN: 'ADMIN',
  STAFF: 'STAFF'
};

export type AdminRole = (typeof AdminRole)[keyof typeof AdminRole]


export const RequestStatus: {
  PENDING: 'PENDING',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED'
};

export type RequestStatus = (typeof RequestStatus)[keyof typeof RequestStatus]


export const LookupType: {
  CERTIFICATE: 'CERTIFICATE',
  STUDENT_ID_CARD: 'STUDENT_ID_CARD'
};

export type LookupType = (typeof LookupType)[keyof typeof LookupType]

}

export type AdminRole = $Enums.AdminRole

export const AdminRole: typeof $Enums.AdminRole

export type RequestStatus = $Enums.RequestStatus

export const RequestStatus: typeof $Enums.RequestStatus

export type LookupType = $Enums.LookupType

export const LookupType: typeof $Enums.LookupType

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more AdminUsers
 * const adminUsers = await prisma.adminUser.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more AdminUsers
   * const adminUsers = await prisma.adminUser.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.adminUser`: Exposes CRUD operations for the **AdminUser** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AdminUsers
    * const adminUsers = await prisma.adminUser.findMany()
    * ```
    */
  get adminUser(): Prisma.AdminUserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.instituteRequest`: Exposes CRUD operations for the **InstituteRequest** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more InstituteRequests
    * const instituteRequests = await prisma.instituteRequest.findMany()
    * ```
    */
  get instituteRequest(): Prisma.InstituteRequestDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.institute`: Exposes CRUD operations for the **Institute** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Institutes
    * const institutes = await prisma.institute.findMany()
    * ```
    */
  get institute(): Prisma.InstituteDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.pricingTemplate`: Exposes CRUD operations for the **PricingTemplate** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PricingTemplates
    * const pricingTemplates = await prisma.pricingTemplate.findMany()
    * ```
    */
  get pricingTemplate(): Prisma.PricingTemplateDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.pricingInstallment`: Exposes CRUD operations for the **PricingInstallment** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PricingInstallments
    * const pricingInstallments = await prisma.pricingInstallment.findMany()
    * ```
    */
  get pricingInstallment(): Prisma.PricingInstallmentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.gradingScale`: Exposes CRUD operations for the **GradingScale** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more GradingScales
    * const gradingScales = await prisma.gradingScale.findMany()
    * ```
    */
  get gradingScale(): Prisma.GradingScaleDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.gradingRule`: Exposes CRUD operations for the **GradingRule** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more GradingRules
    * const gradingRules = await prisma.gradingRule.findMany()
    * ```
    */
  get gradingRule(): Prisma.GradingRuleDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.credentialLookup`: Exposes CRUD operations for the **CredentialLookup** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CredentialLookups
    * const credentialLookups = await prisma.credentialLookup.findMany()
    * ```
    */
  get credentialLookup(): Prisma.CredentialLookupDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.3
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    AdminUser: 'AdminUser',
    InstituteRequest: 'InstituteRequest',
    Institute: 'Institute',
    PricingTemplate: 'PricingTemplate',
    PricingInstallment: 'PricingInstallment',
    GradingScale: 'GradingScale',
    GradingRule: 'GradingRule',
    CredentialLookup: 'CredentialLookup'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "adminUser" | "instituteRequest" | "institute" | "pricingTemplate" | "pricingInstallment" | "gradingScale" | "gradingRule" | "credentialLookup"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      AdminUser: {
        payload: Prisma.$AdminUserPayload<ExtArgs>
        fields: Prisma.AdminUserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AdminUserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminUserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AdminUserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminUserPayload>
          }
          findFirst: {
            args: Prisma.AdminUserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminUserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AdminUserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminUserPayload>
          }
          findMany: {
            args: Prisma.AdminUserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminUserPayload>[]
          }
          create: {
            args: Prisma.AdminUserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminUserPayload>
          }
          createMany: {
            args: Prisma.AdminUserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AdminUserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminUserPayload>[]
          }
          delete: {
            args: Prisma.AdminUserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminUserPayload>
          }
          update: {
            args: Prisma.AdminUserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminUserPayload>
          }
          deleteMany: {
            args: Prisma.AdminUserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AdminUserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AdminUserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminUserPayload>[]
          }
          upsert: {
            args: Prisma.AdminUserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminUserPayload>
          }
          aggregate: {
            args: Prisma.AdminUserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAdminUser>
          }
          groupBy: {
            args: Prisma.AdminUserGroupByArgs<ExtArgs>
            result: $Utils.Optional<AdminUserGroupByOutputType>[]
          }
          count: {
            args: Prisma.AdminUserCountArgs<ExtArgs>
            result: $Utils.Optional<AdminUserCountAggregateOutputType> | number
          }
        }
      }
      InstituteRequest: {
        payload: Prisma.$InstituteRequestPayload<ExtArgs>
        fields: Prisma.InstituteRequestFieldRefs
        operations: {
          findUnique: {
            args: Prisma.InstituteRequestFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstituteRequestPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.InstituteRequestFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstituteRequestPayload>
          }
          findFirst: {
            args: Prisma.InstituteRequestFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstituteRequestPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.InstituteRequestFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstituteRequestPayload>
          }
          findMany: {
            args: Prisma.InstituteRequestFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstituteRequestPayload>[]
          }
          create: {
            args: Prisma.InstituteRequestCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstituteRequestPayload>
          }
          createMany: {
            args: Prisma.InstituteRequestCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.InstituteRequestCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstituteRequestPayload>[]
          }
          delete: {
            args: Prisma.InstituteRequestDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstituteRequestPayload>
          }
          update: {
            args: Prisma.InstituteRequestUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstituteRequestPayload>
          }
          deleteMany: {
            args: Prisma.InstituteRequestDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.InstituteRequestUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.InstituteRequestUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstituteRequestPayload>[]
          }
          upsert: {
            args: Prisma.InstituteRequestUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstituteRequestPayload>
          }
          aggregate: {
            args: Prisma.InstituteRequestAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateInstituteRequest>
          }
          groupBy: {
            args: Prisma.InstituteRequestGroupByArgs<ExtArgs>
            result: $Utils.Optional<InstituteRequestGroupByOutputType>[]
          }
          count: {
            args: Prisma.InstituteRequestCountArgs<ExtArgs>
            result: $Utils.Optional<InstituteRequestCountAggregateOutputType> | number
          }
        }
      }
      Institute: {
        payload: Prisma.$InstitutePayload<ExtArgs>
        fields: Prisma.InstituteFieldRefs
        operations: {
          findUnique: {
            args: Prisma.InstituteFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstitutePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.InstituteFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstitutePayload>
          }
          findFirst: {
            args: Prisma.InstituteFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstitutePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.InstituteFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstitutePayload>
          }
          findMany: {
            args: Prisma.InstituteFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstitutePayload>[]
          }
          create: {
            args: Prisma.InstituteCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstitutePayload>
          }
          createMany: {
            args: Prisma.InstituteCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.InstituteCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstitutePayload>[]
          }
          delete: {
            args: Prisma.InstituteDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstitutePayload>
          }
          update: {
            args: Prisma.InstituteUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstitutePayload>
          }
          deleteMany: {
            args: Prisma.InstituteDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.InstituteUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.InstituteUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstitutePayload>[]
          }
          upsert: {
            args: Prisma.InstituteUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstitutePayload>
          }
          aggregate: {
            args: Prisma.InstituteAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateInstitute>
          }
          groupBy: {
            args: Prisma.InstituteGroupByArgs<ExtArgs>
            result: $Utils.Optional<InstituteGroupByOutputType>[]
          }
          count: {
            args: Prisma.InstituteCountArgs<ExtArgs>
            result: $Utils.Optional<InstituteCountAggregateOutputType> | number
          }
        }
      }
      PricingTemplate: {
        payload: Prisma.$PricingTemplatePayload<ExtArgs>
        fields: Prisma.PricingTemplateFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PricingTemplateFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PricingTemplatePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PricingTemplateFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PricingTemplatePayload>
          }
          findFirst: {
            args: Prisma.PricingTemplateFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PricingTemplatePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PricingTemplateFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PricingTemplatePayload>
          }
          findMany: {
            args: Prisma.PricingTemplateFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PricingTemplatePayload>[]
          }
          create: {
            args: Prisma.PricingTemplateCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PricingTemplatePayload>
          }
          createMany: {
            args: Prisma.PricingTemplateCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PricingTemplateCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PricingTemplatePayload>[]
          }
          delete: {
            args: Prisma.PricingTemplateDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PricingTemplatePayload>
          }
          update: {
            args: Prisma.PricingTemplateUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PricingTemplatePayload>
          }
          deleteMany: {
            args: Prisma.PricingTemplateDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PricingTemplateUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PricingTemplateUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PricingTemplatePayload>[]
          }
          upsert: {
            args: Prisma.PricingTemplateUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PricingTemplatePayload>
          }
          aggregate: {
            args: Prisma.PricingTemplateAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePricingTemplate>
          }
          groupBy: {
            args: Prisma.PricingTemplateGroupByArgs<ExtArgs>
            result: $Utils.Optional<PricingTemplateGroupByOutputType>[]
          }
          count: {
            args: Prisma.PricingTemplateCountArgs<ExtArgs>
            result: $Utils.Optional<PricingTemplateCountAggregateOutputType> | number
          }
        }
      }
      PricingInstallment: {
        payload: Prisma.$PricingInstallmentPayload<ExtArgs>
        fields: Prisma.PricingInstallmentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PricingInstallmentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PricingInstallmentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PricingInstallmentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PricingInstallmentPayload>
          }
          findFirst: {
            args: Prisma.PricingInstallmentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PricingInstallmentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PricingInstallmentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PricingInstallmentPayload>
          }
          findMany: {
            args: Prisma.PricingInstallmentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PricingInstallmentPayload>[]
          }
          create: {
            args: Prisma.PricingInstallmentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PricingInstallmentPayload>
          }
          createMany: {
            args: Prisma.PricingInstallmentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PricingInstallmentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PricingInstallmentPayload>[]
          }
          delete: {
            args: Prisma.PricingInstallmentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PricingInstallmentPayload>
          }
          update: {
            args: Prisma.PricingInstallmentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PricingInstallmentPayload>
          }
          deleteMany: {
            args: Prisma.PricingInstallmentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PricingInstallmentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PricingInstallmentUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PricingInstallmentPayload>[]
          }
          upsert: {
            args: Prisma.PricingInstallmentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PricingInstallmentPayload>
          }
          aggregate: {
            args: Prisma.PricingInstallmentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePricingInstallment>
          }
          groupBy: {
            args: Prisma.PricingInstallmentGroupByArgs<ExtArgs>
            result: $Utils.Optional<PricingInstallmentGroupByOutputType>[]
          }
          count: {
            args: Prisma.PricingInstallmentCountArgs<ExtArgs>
            result: $Utils.Optional<PricingInstallmentCountAggregateOutputType> | number
          }
        }
      }
      GradingScale: {
        payload: Prisma.$GradingScalePayload<ExtArgs>
        fields: Prisma.GradingScaleFieldRefs
        operations: {
          findUnique: {
            args: Prisma.GradingScaleFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradingScalePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.GradingScaleFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradingScalePayload>
          }
          findFirst: {
            args: Prisma.GradingScaleFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradingScalePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.GradingScaleFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradingScalePayload>
          }
          findMany: {
            args: Prisma.GradingScaleFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradingScalePayload>[]
          }
          create: {
            args: Prisma.GradingScaleCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradingScalePayload>
          }
          createMany: {
            args: Prisma.GradingScaleCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.GradingScaleCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradingScalePayload>[]
          }
          delete: {
            args: Prisma.GradingScaleDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradingScalePayload>
          }
          update: {
            args: Prisma.GradingScaleUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradingScalePayload>
          }
          deleteMany: {
            args: Prisma.GradingScaleDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.GradingScaleUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.GradingScaleUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradingScalePayload>[]
          }
          upsert: {
            args: Prisma.GradingScaleUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradingScalePayload>
          }
          aggregate: {
            args: Prisma.GradingScaleAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateGradingScale>
          }
          groupBy: {
            args: Prisma.GradingScaleGroupByArgs<ExtArgs>
            result: $Utils.Optional<GradingScaleGroupByOutputType>[]
          }
          count: {
            args: Prisma.GradingScaleCountArgs<ExtArgs>
            result: $Utils.Optional<GradingScaleCountAggregateOutputType> | number
          }
        }
      }
      GradingRule: {
        payload: Prisma.$GradingRulePayload<ExtArgs>
        fields: Prisma.GradingRuleFieldRefs
        operations: {
          findUnique: {
            args: Prisma.GradingRuleFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradingRulePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.GradingRuleFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradingRulePayload>
          }
          findFirst: {
            args: Prisma.GradingRuleFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradingRulePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.GradingRuleFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradingRulePayload>
          }
          findMany: {
            args: Prisma.GradingRuleFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradingRulePayload>[]
          }
          create: {
            args: Prisma.GradingRuleCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradingRulePayload>
          }
          createMany: {
            args: Prisma.GradingRuleCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.GradingRuleCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradingRulePayload>[]
          }
          delete: {
            args: Prisma.GradingRuleDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradingRulePayload>
          }
          update: {
            args: Prisma.GradingRuleUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradingRulePayload>
          }
          deleteMany: {
            args: Prisma.GradingRuleDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.GradingRuleUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.GradingRuleUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradingRulePayload>[]
          }
          upsert: {
            args: Prisma.GradingRuleUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradingRulePayload>
          }
          aggregate: {
            args: Prisma.GradingRuleAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateGradingRule>
          }
          groupBy: {
            args: Prisma.GradingRuleGroupByArgs<ExtArgs>
            result: $Utils.Optional<GradingRuleGroupByOutputType>[]
          }
          count: {
            args: Prisma.GradingRuleCountArgs<ExtArgs>
            result: $Utils.Optional<GradingRuleCountAggregateOutputType> | number
          }
        }
      }
      CredentialLookup: {
        payload: Prisma.$CredentialLookupPayload<ExtArgs>
        fields: Prisma.CredentialLookupFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CredentialLookupFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CredentialLookupPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CredentialLookupFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CredentialLookupPayload>
          }
          findFirst: {
            args: Prisma.CredentialLookupFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CredentialLookupPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CredentialLookupFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CredentialLookupPayload>
          }
          findMany: {
            args: Prisma.CredentialLookupFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CredentialLookupPayload>[]
          }
          create: {
            args: Prisma.CredentialLookupCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CredentialLookupPayload>
          }
          createMany: {
            args: Prisma.CredentialLookupCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CredentialLookupCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CredentialLookupPayload>[]
          }
          delete: {
            args: Prisma.CredentialLookupDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CredentialLookupPayload>
          }
          update: {
            args: Prisma.CredentialLookupUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CredentialLookupPayload>
          }
          deleteMany: {
            args: Prisma.CredentialLookupDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CredentialLookupUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CredentialLookupUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CredentialLookupPayload>[]
          }
          upsert: {
            args: Prisma.CredentialLookupUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CredentialLookupPayload>
          }
          aggregate: {
            args: Prisma.CredentialLookupAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCredentialLookup>
          }
          groupBy: {
            args: Prisma.CredentialLookupGroupByArgs<ExtArgs>
            result: $Utils.Optional<CredentialLookupGroupByOutputType>[]
          }
          count: {
            args: Prisma.CredentialLookupCountArgs<ExtArgs>
            result: $Utils.Optional<CredentialLookupCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    adminUser?: AdminUserOmit
    instituteRequest?: InstituteRequestOmit
    institute?: InstituteOmit
    pricingTemplate?: PricingTemplateOmit
    pricingInstallment?: PricingInstallmentOmit
    gradingScale?: GradingScaleOmit
    gradingRule?: GradingRuleOmit
    credentialLookup?: CredentialLookupOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type PricingTemplateCountOutputType
   */

  export type PricingTemplateCountOutputType = {
    installments: number
  }

  export type PricingTemplateCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    installments?: boolean | PricingTemplateCountOutputTypeCountInstallmentsArgs
  }

  // Custom InputTypes
  /**
   * PricingTemplateCountOutputType without action
   */
  export type PricingTemplateCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PricingTemplateCountOutputType
     */
    select?: PricingTemplateCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PricingTemplateCountOutputType without action
   */
  export type PricingTemplateCountOutputTypeCountInstallmentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PricingInstallmentWhereInput
  }


  /**
   * Count Type GradingScaleCountOutputType
   */

  export type GradingScaleCountOutputType = {
    rules: number
  }

  export type GradingScaleCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    rules?: boolean | GradingScaleCountOutputTypeCountRulesArgs
  }

  // Custom InputTypes
  /**
   * GradingScaleCountOutputType without action
   */
  export type GradingScaleCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingScaleCountOutputType
     */
    select?: GradingScaleCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * GradingScaleCountOutputType without action
   */
  export type GradingScaleCountOutputTypeCountRulesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GradingRuleWhereInput
  }


  /**
   * Models
   */

  /**
   * Model AdminUser
   */

  export type AggregateAdminUser = {
    _count: AdminUserCountAggregateOutputType | null
    _min: AdminUserMinAggregateOutputType | null
    _max: AdminUserMaxAggregateOutputType | null
  }

  export type AdminUserMinAggregateOutputType = {
    id: string | null
    fullName: string | null
    email: string | null
    passwordHash: string | null
    role: $Enums.AdminRole | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AdminUserMaxAggregateOutputType = {
    id: string | null
    fullName: string | null
    email: string | null
    passwordHash: string | null
    role: $Enums.AdminRole | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AdminUserCountAggregateOutputType = {
    id: number
    fullName: number
    email: number
    passwordHash: number
    role: number
    isActive: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type AdminUserMinAggregateInputType = {
    id?: true
    fullName?: true
    email?: true
    passwordHash?: true
    role?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AdminUserMaxAggregateInputType = {
    id?: true
    fullName?: true
    email?: true
    passwordHash?: true
    role?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AdminUserCountAggregateInputType = {
    id?: true
    fullName?: true
    email?: true
    passwordHash?: true
    role?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type AdminUserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AdminUser to aggregate.
     */
    where?: AdminUserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AdminUsers to fetch.
     */
    orderBy?: AdminUserOrderByWithRelationInput | AdminUserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AdminUserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AdminUsers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AdminUsers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AdminUsers
    **/
    _count?: true | AdminUserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AdminUserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AdminUserMaxAggregateInputType
  }

  export type GetAdminUserAggregateType<T extends AdminUserAggregateArgs> = {
        [P in keyof T & keyof AggregateAdminUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAdminUser[P]>
      : GetScalarType<T[P], AggregateAdminUser[P]>
  }




  export type AdminUserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AdminUserWhereInput
    orderBy?: AdminUserOrderByWithAggregationInput | AdminUserOrderByWithAggregationInput[]
    by: AdminUserScalarFieldEnum[] | AdminUserScalarFieldEnum
    having?: AdminUserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AdminUserCountAggregateInputType | true
    _min?: AdminUserMinAggregateInputType
    _max?: AdminUserMaxAggregateInputType
  }

  export type AdminUserGroupByOutputType = {
    id: string
    fullName: string
    email: string
    passwordHash: string
    role: $Enums.AdminRole
    isActive: boolean
    createdAt: Date
    updatedAt: Date
    _count: AdminUserCountAggregateOutputType | null
    _min: AdminUserMinAggregateOutputType | null
    _max: AdminUserMaxAggregateOutputType | null
  }

  type GetAdminUserGroupByPayload<T extends AdminUserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AdminUserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AdminUserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AdminUserGroupByOutputType[P]>
            : GetScalarType<T[P], AdminUserGroupByOutputType[P]>
        }
      >
    >


  export type AdminUserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fullName?: boolean
    email?: boolean
    passwordHash?: boolean
    role?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["adminUser"]>

  export type AdminUserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fullName?: boolean
    email?: boolean
    passwordHash?: boolean
    role?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["adminUser"]>

  export type AdminUserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fullName?: boolean
    email?: boolean
    passwordHash?: boolean
    role?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["adminUser"]>

  export type AdminUserSelectScalar = {
    id?: boolean
    fullName?: boolean
    email?: boolean
    passwordHash?: boolean
    role?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type AdminUserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "fullName" | "email" | "passwordHash" | "role" | "isActive" | "createdAt" | "updatedAt", ExtArgs["result"]["adminUser"]>

  export type $AdminUserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AdminUser"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      fullName: string
      email: string
      passwordHash: string
      role: $Enums.AdminRole
      isActive: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["adminUser"]>
    composites: {}
  }

  type AdminUserGetPayload<S extends boolean | null | undefined | AdminUserDefaultArgs> = $Result.GetResult<Prisma.$AdminUserPayload, S>

  type AdminUserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AdminUserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AdminUserCountAggregateInputType | true
    }

  export interface AdminUserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AdminUser'], meta: { name: 'AdminUser' } }
    /**
     * Find zero or one AdminUser that matches the filter.
     * @param {AdminUserFindUniqueArgs} args - Arguments to find a AdminUser
     * @example
     * // Get one AdminUser
     * const adminUser = await prisma.adminUser.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AdminUserFindUniqueArgs>(args: SelectSubset<T, AdminUserFindUniqueArgs<ExtArgs>>): Prisma__AdminUserClient<$Result.GetResult<Prisma.$AdminUserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AdminUser that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AdminUserFindUniqueOrThrowArgs} args - Arguments to find a AdminUser
     * @example
     * // Get one AdminUser
     * const adminUser = await prisma.adminUser.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AdminUserFindUniqueOrThrowArgs>(args: SelectSubset<T, AdminUserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AdminUserClient<$Result.GetResult<Prisma.$AdminUserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AdminUser that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminUserFindFirstArgs} args - Arguments to find a AdminUser
     * @example
     * // Get one AdminUser
     * const adminUser = await prisma.adminUser.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AdminUserFindFirstArgs>(args?: SelectSubset<T, AdminUserFindFirstArgs<ExtArgs>>): Prisma__AdminUserClient<$Result.GetResult<Prisma.$AdminUserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AdminUser that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminUserFindFirstOrThrowArgs} args - Arguments to find a AdminUser
     * @example
     * // Get one AdminUser
     * const adminUser = await prisma.adminUser.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AdminUserFindFirstOrThrowArgs>(args?: SelectSubset<T, AdminUserFindFirstOrThrowArgs<ExtArgs>>): Prisma__AdminUserClient<$Result.GetResult<Prisma.$AdminUserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AdminUsers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminUserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AdminUsers
     * const adminUsers = await prisma.adminUser.findMany()
     * 
     * // Get first 10 AdminUsers
     * const adminUsers = await prisma.adminUser.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const adminUserWithIdOnly = await prisma.adminUser.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AdminUserFindManyArgs>(args?: SelectSubset<T, AdminUserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdminUserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AdminUser.
     * @param {AdminUserCreateArgs} args - Arguments to create a AdminUser.
     * @example
     * // Create one AdminUser
     * const AdminUser = await prisma.adminUser.create({
     *   data: {
     *     // ... data to create a AdminUser
     *   }
     * })
     * 
     */
    create<T extends AdminUserCreateArgs>(args: SelectSubset<T, AdminUserCreateArgs<ExtArgs>>): Prisma__AdminUserClient<$Result.GetResult<Prisma.$AdminUserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AdminUsers.
     * @param {AdminUserCreateManyArgs} args - Arguments to create many AdminUsers.
     * @example
     * // Create many AdminUsers
     * const adminUser = await prisma.adminUser.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AdminUserCreateManyArgs>(args?: SelectSubset<T, AdminUserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AdminUsers and returns the data saved in the database.
     * @param {AdminUserCreateManyAndReturnArgs} args - Arguments to create many AdminUsers.
     * @example
     * // Create many AdminUsers
     * const adminUser = await prisma.adminUser.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AdminUsers and only return the `id`
     * const adminUserWithIdOnly = await prisma.adminUser.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AdminUserCreateManyAndReturnArgs>(args?: SelectSubset<T, AdminUserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdminUserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AdminUser.
     * @param {AdminUserDeleteArgs} args - Arguments to delete one AdminUser.
     * @example
     * // Delete one AdminUser
     * const AdminUser = await prisma.adminUser.delete({
     *   where: {
     *     // ... filter to delete one AdminUser
     *   }
     * })
     * 
     */
    delete<T extends AdminUserDeleteArgs>(args: SelectSubset<T, AdminUserDeleteArgs<ExtArgs>>): Prisma__AdminUserClient<$Result.GetResult<Prisma.$AdminUserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AdminUser.
     * @param {AdminUserUpdateArgs} args - Arguments to update one AdminUser.
     * @example
     * // Update one AdminUser
     * const adminUser = await prisma.adminUser.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AdminUserUpdateArgs>(args: SelectSubset<T, AdminUserUpdateArgs<ExtArgs>>): Prisma__AdminUserClient<$Result.GetResult<Prisma.$AdminUserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AdminUsers.
     * @param {AdminUserDeleteManyArgs} args - Arguments to filter AdminUsers to delete.
     * @example
     * // Delete a few AdminUsers
     * const { count } = await prisma.adminUser.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AdminUserDeleteManyArgs>(args?: SelectSubset<T, AdminUserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AdminUsers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminUserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AdminUsers
     * const adminUser = await prisma.adminUser.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AdminUserUpdateManyArgs>(args: SelectSubset<T, AdminUserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AdminUsers and returns the data updated in the database.
     * @param {AdminUserUpdateManyAndReturnArgs} args - Arguments to update many AdminUsers.
     * @example
     * // Update many AdminUsers
     * const adminUser = await prisma.adminUser.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AdminUsers and only return the `id`
     * const adminUserWithIdOnly = await prisma.adminUser.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AdminUserUpdateManyAndReturnArgs>(args: SelectSubset<T, AdminUserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdminUserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AdminUser.
     * @param {AdminUserUpsertArgs} args - Arguments to update or create a AdminUser.
     * @example
     * // Update or create a AdminUser
     * const adminUser = await prisma.adminUser.upsert({
     *   create: {
     *     // ... data to create a AdminUser
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AdminUser we want to update
     *   }
     * })
     */
    upsert<T extends AdminUserUpsertArgs>(args: SelectSubset<T, AdminUserUpsertArgs<ExtArgs>>): Prisma__AdminUserClient<$Result.GetResult<Prisma.$AdminUserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AdminUsers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminUserCountArgs} args - Arguments to filter AdminUsers to count.
     * @example
     * // Count the number of AdminUsers
     * const count = await prisma.adminUser.count({
     *   where: {
     *     // ... the filter for the AdminUsers we want to count
     *   }
     * })
    **/
    count<T extends AdminUserCountArgs>(
      args?: Subset<T, AdminUserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AdminUserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AdminUser.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminUserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AdminUserAggregateArgs>(args: Subset<T, AdminUserAggregateArgs>): Prisma.PrismaPromise<GetAdminUserAggregateType<T>>

    /**
     * Group by AdminUser.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminUserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AdminUserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AdminUserGroupByArgs['orderBy'] }
        : { orderBy?: AdminUserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AdminUserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAdminUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AdminUser model
   */
  readonly fields: AdminUserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AdminUser.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AdminUserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the AdminUser model
   */
  interface AdminUserFieldRefs {
    readonly id: FieldRef<"AdminUser", 'String'>
    readonly fullName: FieldRef<"AdminUser", 'String'>
    readonly email: FieldRef<"AdminUser", 'String'>
    readonly passwordHash: FieldRef<"AdminUser", 'String'>
    readonly role: FieldRef<"AdminUser", 'AdminRole'>
    readonly isActive: FieldRef<"AdminUser", 'Boolean'>
    readonly createdAt: FieldRef<"AdminUser", 'DateTime'>
    readonly updatedAt: FieldRef<"AdminUser", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AdminUser findUnique
   */
  export type AdminUserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminUser
     */
    select?: AdminUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdminUser
     */
    omit?: AdminUserOmit<ExtArgs> | null
    /**
     * Filter, which AdminUser to fetch.
     */
    where: AdminUserWhereUniqueInput
  }

  /**
   * AdminUser findUniqueOrThrow
   */
  export type AdminUserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminUser
     */
    select?: AdminUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdminUser
     */
    omit?: AdminUserOmit<ExtArgs> | null
    /**
     * Filter, which AdminUser to fetch.
     */
    where: AdminUserWhereUniqueInput
  }

  /**
   * AdminUser findFirst
   */
  export type AdminUserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminUser
     */
    select?: AdminUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdminUser
     */
    omit?: AdminUserOmit<ExtArgs> | null
    /**
     * Filter, which AdminUser to fetch.
     */
    where?: AdminUserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AdminUsers to fetch.
     */
    orderBy?: AdminUserOrderByWithRelationInput | AdminUserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AdminUsers.
     */
    cursor?: AdminUserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AdminUsers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AdminUsers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AdminUsers.
     */
    distinct?: AdminUserScalarFieldEnum | AdminUserScalarFieldEnum[]
  }

  /**
   * AdminUser findFirstOrThrow
   */
  export type AdminUserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminUser
     */
    select?: AdminUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdminUser
     */
    omit?: AdminUserOmit<ExtArgs> | null
    /**
     * Filter, which AdminUser to fetch.
     */
    where?: AdminUserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AdminUsers to fetch.
     */
    orderBy?: AdminUserOrderByWithRelationInput | AdminUserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AdminUsers.
     */
    cursor?: AdminUserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AdminUsers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AdminUsers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AdminUsers.
     */
    distinct?: AdminUserScalarFieldEnum | AdminUserScalarFieldEnum[]
  }

  /**
   * AdminUser findMany
   */
  export type AdminUserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminUser
     */
    select?: AdminUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdminUser
     */
    omit?: AdminUserOmit<ExtArgs> | null
    /**
     * Filter, which AdminUsers to fetch.
     */
    where?: AdminUserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AdminUsers to fetch.
     */
    orderBy?: AdminUserOrderByWithRelationInput | AdminUserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AdminUsers.
     */
    cursor?: AdminUserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AdminUsers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AdminUsers.
     */
    skip?: number
    distinct?: AdminUserScalarFieldEnum | AdminUserScalarFieldEnum[]
  }

  /**
   * AdminUser create
   */
  export type AdminUserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminUser
     */
    select?: AdminUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdminUser
     */
    omit?: AdminUserOmit<ExtArgs> | null
    /**
     * The data needed to create a AdminUser.
     */
    data: XOR<AdminUserCreateInput, AdminUserUncheckedCreateInput>
  }

  /**
   * AdminUser createMany
   */
  export type AdminUserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AdminUsers.
     */
    data: AdminUserCreateManyInput | AdminUserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AdminUser createManyAndReturn
   */
  export type AdminUserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminUser
     */
    select?: AdminUserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AdminUser
     */
    omit?: AdminUserOmit<ExtArgs> | null
    /**
     * The data used to create many AdminUsers.
     */
    data: AdminUserCreateManyInput | AdminUserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AdminUser update
   */
  export type AdminUserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminUser
     */
    select?: AdminUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdminUser
     */
    omit?: AdminUserOmit<ExtArgs> | null
    /**
     * The data needed to update a AdminUser.
     */
    data: XOR<AdminUserUpdateInput, AdminUserUncheckedUpdateInput>
    /**
     * Choose, which AdminUser to update.
     */
    where: AdminUserWhereUniqueInput
  }

  /**
   * AdminUser updateMany
   */
  export type AdminUserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AdminUsers.
     */
    data: XOR<AdminUserUpdateManyMutationInput, AdminUserUncheckedUpdateManyInput>
    /**
     * Filter which AdminUsers to update
     */
    where?: AdminUserWhereInput
    /**
     * Limit how many AdminUsers to update.
     */
    limit?: number
  }

  /**
   * AdminUser updateManyAndReturn
   */
  export type AdminUserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminUser
     */
    select?: AdminUserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AdminUser
     */
    omit?: AdminUserOmit<ExtArgs> | null
    /**
     * The data used to update AdminUsers.
     */
    data: XOR<AdminUserUpdateManyMutationInput, AdminUserUncheckedUpdateManyInput>
    /**
     * Filter which AdminUsers to update
     */
    where?: AdminUserWhereInput
    /**
     * Limit how many AdminUsers to update.
     */
    limit?: number
  }

  /**
   * AdminUser upsert
   */
  export type AdminUserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminUser
     */
    select?: AdminUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdminUser
     */
    omit?: AdminUserOmit<ExtArgs> | null
    /**
     * The filter to search for the AdminUser to update in case it exists.
     */
    where: AdminUserWhereUniqueInput
    /**
     * In case the AdminUser found by the `where` argument doesn't exist, create a new AdminUser with this data.
     */
    create: XOR<AdminUserCreateInput, AdminUserUncheckedCreateInput>
    /**
     * In case the AdminUser was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AdminUserUpdateInput, AdminUserUncheckedUpdateInput>
  }

  /**
   * AdminUser delete
   */
  export type AdminUserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminUser
     */
    select?: AdminUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdminUser
     */
    omit?: AdminUserOmit<ExtArgs> | null
    /**
     * Filter which AdminUser to delete.
     */
    where: AdminUserWhereUniqueInput
  }

  /**
   * AdminUser deleteMany
   */
  export type AdminUserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AdminUsers to delete
     */
    where?: AdminUserWhereInput
    /**
     * Limit how many AdminUsers to delete.
     */
    limit?: number
  }

  /**
   * AdminUser without action
   */
  export type AdminUserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminUser
     */
    select?: AdminUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdminUser
     */
    omit?: AdminUserOmit<ExtArgs> | null
  }


  /**
   * Model InstituteRequest
   */

  export type AggregateInstituteRequest = {
    _count: InstituteRequestCountAggregateOutputType | null
    _min: InstituteRequestMinAggregateOutputType | null
    _max: InstituteRequestMaxAggregateOutputType | null
  }

  export type InstituteRequestMinAggregateOutputType = {
    id: string | null
    instituteName: string | null
    contactPerson: string | null
    email: string | null
    phone: string | null
    address: string | null
    notes: string | null
    status: $Enums.RequestStatus | null
    reviewedById: string | null
    reviewedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type InstituteRequestMaxAggregateOutputType = {
    id: string | null
    instituteName: string | null
    contactPerson: string | null
    email: string | null
    phone: string | null
    address: string | null
    notes: string | null
    status: $Enums.RequestStatus | null
    reviewedById: string | null
    reviewedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type InstituteRequestCountAggregateOutputType = {
    id: number
    instituteName: number
    contactPerson: number
    email: number
    phone: number
    address: number
    notes: number
    status: number
    reviewedById: number
    reviewedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type InstituteRequestMinAggregateInputType = {
    id?: true
    instituteName?: true
    contactPerson?: true
    email?: true
    phone?: true
    address?: true
    notes?: true
    status?: true
    reviewedById?: true
    reviewedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type InstituteRequestMaxAggregateInputType = {
    id?: true
    instituteName?: true
    contactPerson?: true
    email?: true
    phone?: true
    address?: true
    notes?: true
    status?: true
    reviewedById?: true
    reviewedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type InstituteRequestCountAggregateInputType = {
    id?: true
    instituteName?: true
    contactPerson?: true
    email?: true
    phone?: true
    address?: true
    notes?: true
    status?: true
    reviewedById?: true
    reviewedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type InstituteRequestAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which InstituteRequest to aggregate.
     */
    where?: InstituteRequestWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InstituteRequests to fetch.
     */
    orderBy?: InstituteRequestOrderByWithRelationInput | InstituteRequestOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: InstituteRequestWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InstituteRequests from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InstituteRequests.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned InstituteRequests
    **/
    _count?: true | InstituteRequestCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: InstituteRequestMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: InstituteRequestMaxAggregateInputType
  }

  export type GetInstituteRequestAggregateType<T extends InstituteRequestAggregateArgs> = {
        [P in keyof T & keyof AggregateInstituteRequest]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateInstituteRequest[P]>
      : GetScalarType<T[P], AggregateInstituteRequest[P]>
  }




  export type InstituteRequestGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InstituteRequestWhereInput
    orderBy?: InstituteRequestOrderByWithAggregationInput | InstituteRequestOrderByWithAggregationInput[]
    by: InstituteRequestScalarFieldEnum[] | InstituteRequestScalarFieldEnum
    having?: InstituteRequestScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: InstituteRequestCountAggregateInputType | true
    _min?: InstituteRequestMinAggregateInputType
    _max?: InstituteRequestMaxAggregateInputType
  }

  export type InstituteRequestGroupByOutputType = {
    id: string
    instituteName: string
    contactPerson: string
    email: string
    phone: string
    address: string | null
    notes: string | null
    status: $Enums.RequestStatus
    reviewedById: string | null
    reviewedAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: InstituteRequestCountAggregateOutputType | null
    _min: InstituteRequestMinAggregateOutputType | null
    _max: InstituteRequestMaxAggregateOutputType | null
  }

  type GetInstituteRequestGroupByPayload<T extends InstituteRequestGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<InstituteRequestGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof InstituteRequestGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], InstituteRequestGroupByOutputType[P]>
            : GetScalarType<T[P], InstituteRequestGroupByOutputType[P]>
        }
      >
    >


  export type InstituteRequestSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    instituteName?: boolean
    contactPerson?: boolean
    email?: boolean
    phone?: boolean
    address?: boolean
    notes?: boolean
    status?: boolean
    reviewedById?: boolean
    reviewedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["instituteRequest"]>

  export type InstituteRequestSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    instituteName?: boolean
    contactPerson?: boolean
    email?: boolean
    phone?: boolean
    address?: boolean
    notes?: boolean
    status?: boolean
    reviewedById?: boolean
    reviewedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["instituteRequest"]>

  export type InstituteRequestSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    instituteName?: boolean
    contactPerson?: boolean
    email?: boolean
    phone?: boolean
    address?: boolean
    notes?: boolean
    status?: boolean
    reviewedById?: boolean
    reviewedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["instituteRequest"]>

  export type InstituteRequestSelectScalar = {
    id?: boolean
    instituteName?: boolean
    contactPerson?: boolean
    email?: boolean
    phone?: boolean
    address?: boolean
    notes?: boolean
    status?: boolean
    reviewedById?: boolean
    reviewedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type InstituteRequestOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "instituteName" | "contactPerson" | "email" | "phone" | "address" | "notes" | "status" | "reviewedById" | "reviewedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["instituteRequest"]>

  export type $InstituteRequestPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "InstituteRequest"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      instituteName: string
      contactPerson: string
      email: string
      phone: string
      address: string | null
      notes: string | null
      status: $Enums.RequestStatus
      reviewedById: string | null
      reviewedAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["instituteRequest"]>
    composites: {}
  }

  type InstituteRequestGetPayload<S extends boolean | null | undefined | InstituteRequestDefaultArgs> = $Result.GetResult<Prisma.$InstituteRequestPayload, S>

  type InstituteRequestCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<InstituteRequestFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: InstituteRequestCountAggregateInputType | true
    }

  export interface InstituteRequestDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['InstituteRequest'], meta: { name: 'InstituteRequest' } }
    /**
     * Find zero or one InstituteRequest that matches the filter.
     * @param {InstituteRequestFindUniqueArgs} args - Arguments to find a InstituteRequest
     * @example
     * // Get one InstituteRequest
     * const instituteRequest = await prisma.instituteRequest.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends InstituteRequestFindUniqueArgs>(args: SelectSubset<T, InstituteRequestFindUniqueArgs<ExtArgs>>): Prisma__InstituteRequestClient<$Result.GetResult<Prisma.$InstituteRequestPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one InstituteRequest that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {InstituteRequestFindUniqueOrThrowArgs} args - Arguments to find a InstituteRequest
     * @example
     * // Get one InstituteRequest
     * const instituteRequest = await prisma.instituteRequest.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends InstituteRequestFindUniqueOrThrowArgs>(args: SelectSubset<T, InstituteRequestFindUniqueOrThrowArgs<ExtArgs>>): Prisma__InstituteRequestClient<$Result.GetResult<Prisma.$InstituteRequestPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first InstituteRequest that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstituteRequestFindFirstArgs} args - Arguments to find a InstituteRequest
     * @example
     * // Get one InstituteRequest
     * const instituteRequest = await prisma.instituteRequest.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends InstituteRequestFindFirstArgs>(args?: SelectSubset<T, InstituteRequestFindFirstArgs<ExtArgs>>): Prisma__InstituteRequestClient<$Result.GetResult<Prisma.$InstituteRequestPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first InstituteRequest that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstituteRequestFindFirstOrThrowArgs} args - Arguments to find a InstituteRequest
     * @example
     * // Get one InstituteRequest
     * const instituteRequest = await prisma.instituteRequest.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends InstituteRequestFindFirstOrThrowArgs>(args?: SelectSubset<T, InstituteRequestFindFirstOrThrowArgs<ExtArgs>>): Prisma__InstituteRequestClient<$Result.GetResult<Prisma.$InstituteRequestPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more InstituteRequests that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstituteRequestFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all InstituteRequests
     * const instituteRequests = await prisma.instituteRequest.findMany()
     * 
     * // Get first 10 InstituteRequests
     * const instituteRequests = await prisma.instituteRequest.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const instituteRequestWithIdOnly = await prisma.instituteRequest.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends InstituteRequestFindManyArgs>(args?: SelectSubset<T, InstituteRequestFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InstituteRequestPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a InstituteRequest.
     * @param {InstituteRequestCreateArgs} args - Arguments to create a InstituteRequest.
     * @example
     * // Create one InstituteRequest
     * const InstituteRequest = await prisma.instituteRequest.create({
     *   data: {
     *     // ... data to create a InstituteRequest
     *   }
     * })
     * 
     */
    create<T extends InstituteRequestCreateArgs>(args: SelectSubset<T, InstituteRequestCreateArgs<ExtArgs>>): Prisma__InstituteRequestClient<$Result.GetResult<Prisma.$InstituteRequestPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many InstituteRequests.
     * @param {InstituteRequestCreateManyArgs} args - Arguments to create many InstituteRequests.
     * @example
     * // Create many InstituteRequests
     * const instituteRequest = await prisma.instituteRequest.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends InstituteRequestCreateManyArgs>(args?: SelectSubset<T, InstituteRequestCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many InstituteRequests and returns the data saved in the database.
     * @param {InstituteRequestCreateManyAndReturnArgs} args - Arguments to create many InstituteRequests.
     * @example
     * // Create many InstituteRequests
     * const instituteRequest = await prisma.instituteRequest.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many InstituteRequests and only return the `id`
     * const instituteRequestWithIdOnly = await prisma.instituteRequest.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends InstituteRequestCreateManyAndReturnArgs>(args?: SelectSubset<T, InstituteRequestCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InstituteRequestPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a InstituteRequest.
     * @param {InstituteRequestDeleteArgs} args - Arguments to delete one InstituteRequest.
     * @example
     * // Delete one InstituteRequest
     * const InstituteRequest = await prisma.instituteRequest.delete({
     *   where: {
     *     // ... filter to delete one InstituteRequest
     *   }
     * })
     * 
     */
    delete<T extends InstituteRequestDeleteArgs>(args: SelectSubset<T, InstituteRequestDeleteArgs<ExtArgs>>): Prisma__InstituteRequestClient<$Result.GetResult<Prisma.$InstituteRequestPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one InstituteRequest.
     * @param {InstituteRequestUpdateArgs} args - Arguments to update one InstituteRequest.
     * @example
     * // Update one InstituteRequest
     * const instituteRequest = await prisma.instituteRequest.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends InstituteRequestUpdateArgs>(args: SelectSubset<T, InstituteRequestUpdateArgs<ExtArgs>>): Prisma__InstituteRequestClient<$Result.GetResult<Prisma.$InstituteRequestPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more InstituteRequests.
     * @param {InstituteRequestDeleteManyArgs} args - Arguments to filter InstituteRequests to delete.
     * @example
     * // Delete a few InstituteRequests
     * const { count } = await prisma.instituteRequest.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends InstituteRequestDeleteManyArgs>(args?: SelectSubset<T, InstituteRequestDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more InstituteRequests.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstituteRequestUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many InstituteRequests
     * const instituteRequest = await prisma.instituteRequest.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends InstituteRequestUpdateManyArgs>(args: SelectSubset<T, InstituteRequestUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more InstituteRequests and returns the data updated in the database.
     * @param {InstituteRequestUpdateManyAndReturnArgs} args - Arguments to update many InstituteRequests.
     * @example
     * // Update many InstituteRequests
     * const instituteRequest = await prisma.instituteRequest.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more InstituteRequests and only return the `id`
     * const instituteRequestWithIdOnly = await prisma.instituteRequest.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends InstituteRequestUpdateManyAndReturnArgs>(args: SelectSubset<T, InstituteRequestUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InstituteRequestPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one InstituteRequest.
     * @param {InstituteRequestUpsertArgs} args - Arguments to update or create a InstituteRequest.
     * @example
     * // Update or create a InstituteRequest
     * const instituteRequest = await prisma.instituteRequest.upsert({
     *   create: {
     *     // ... data to create a InstituteRequest
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the InstituteRequest we want to update
     *   }
     * })
     */
    upsert<T extends InstituteRequestUpsertArgs>(args: SelectSubset<T, InstituteRequestUpsertArgs<ExtArgs>>): Prisma__InstituteRequestClient<$Result.GetResult<Prisma.$InstituteRequestPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of InstituteRequests.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstituteRequestCountArgs} args - Arguments to filter InstituteRequests to count.
     * @example
     * // Count the number of InstituteRequests
     * const count = await prisma.instituteRequest.count({
     *   where: {
     *     // ... the filter for the InstituteRequests we want to count
     *   }
     * })
    **/
    count<T extends InstituteRequestCountArgs>(
      args?: Subset<T, InstituteRequestCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], InstituteRequestCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a InstituteRequest.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstituteRequestAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends InstituteRequestAggregateArgs>(args: Subset<T, InstituteRequestAggregateArgs>): Prisma.PrismaPromise<GetInstituteRequestAggregateType<T>>

    /**
     * Group by InstituteRequest.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstituteRequestGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends InstituteRequestGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: InstituteRequestGroupByArgs['orderBy'] }
        : { orderBy?: InstituteRequestGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, InstituteRequestGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetInstituteRequestGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the InstituteRequest model
   */
  readonly fields: InstituteRequestFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for InstituteRequest.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__InstituteRequestClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the InstituteRequest model
   */
  interface InstituteRequestFieldRefs {
    readonly id: FieldRef<"InstituteRequest", 'String'>
    readonly instituteName: FieldRef<"InstituteRequest", 'String'>
    readonly contactPerson: FieldRef<"InstituteRequest", 'String'>
    readonly email: FieldRef<"InstituteRequest", 'String'>
    readonly phone: FieldRef<"InstituteRequest", 'String'>
    readonly address: FieldRef<"InstituteRequest", 'String'>
    readonly notes: FieldRef<"InstituteRequest", 'String'>
    readonly status: FieldRef<"InstituteRequest", 'RequestStatus'>
    readonly reviewedById: FieldRef<"InstituteRequest", 'String'>
    readonly reviewedAt: FieldRef<"InstituteRequest", 'DateTime'>
    readonly createdAt: FieldRef<"InstituteRequest", 'DateTime'>
    readonly updatedAt: FieldRef<"InstituteRequest", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * InstituteRequest findUnique
   */
  export type InstituteRequestFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstituteRequest
     */
    select?: InstituteRequestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InstituteRequest
     */
    omit?: InstituteRequestOmit<ExtArgs> | null
    /**
     * Filter, which InstituteRequest to fetch.
     */
    where: InstituteRequestWhereUniqueInput
  }

  /**
   * InstituteRequest findUniqueOrThrow
   */
  export type InstituteRequestFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstituteRequest
     */
    select?: InstituteRequestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InstituteRequest
     */
    omit?: InstituteRequestOmit<ExtArgs> | null
    /**
     * Filter, which InstituteRequest to fetch.
     */
    where: InstituteRequestWhereUniqueInput
  }

  /**
   * InstituteRequest findFirst
   */
  export type InstituteRequestFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstituteRequest
     */
    select?: InstituteRequestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InstituteRequest
     */
    omit?: InstituteRequestOmit<ExtArgs> | null
    /**
     * Filter, which InstituteRequest to fetch.
     */
    where?: InstituteRequestWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InstituteRequests to fetch.
     */
    orderBy?: InstituteRequestOrderByWithRelationInput | InstituteRequestOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for InstituteRequests.
     */
    cursor?: InstituteRequestWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InstituteRequests from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InstituteRequests.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of InstituteRequests.
     */
    distinct?: InstituteRequestScalarFieldEnum | InstituteRequestScalarFieldEnum[]
  }

  /**
   * InstituteRequest findFirstOrThrow
   */
  export type InstituteRequestFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstituteRequest
     */
    select?: InstituteRequestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InstituteRequest
     */
    omit?: InstituteRequestOmit<ExtArgs> | null
    /**
     * Filter, which InstituteRequest to fetch.
     */
    where?: InstituteRequestWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InstituteRequests to fetch.
     */
    orderBy?: InstituteRequestOrderByWithRelationInput | InstituteRequestOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for InstituteRequests.
     */
    cursor?: InstituteRequestWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InstituteRequests from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InstituteRequests.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of InstituteRequests.
     */
    distinct?: InstituteRequestScalarFieldEnum | InstituteRequestScalarFieldEnum[]
  }

  /**
   * InstituteRequest findMany
   */
  export type InstituteRequestFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstituteRequest
     */
    select?: InstituteRequestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InstituteRequest
     */
    omit?: InstituteRequestOmit<ExtArgs> | null
    /**
     * Filter, which InstituteRequests to fetch.
     */
    where?: InstituteRequestWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InstituteRequests to fetch.
     */
    orderBy?: InstituteRequestOrderByWithRelationInput | InstituteRequestOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing InstituteRequests.
     */
    cursor?: InstituteRequestWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InstituteRequests from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InstituteRequests.
     */
    skip?: number
    distinct?: InstituteRequestScalarFieldEnum | InstituteRequestScalarFieldEnum[]
  }

  /**
   * InstituteRequest create
   */
  export type InstituteRequestCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstituteRequest
     */
    select?: InstituteRequestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InstituteRequest
     */
    omit?: InstituteRequestOmit<ExtArgs> | null
    /**
     * The data needed to create a InstituteRequest.
     */
    data: XOR<InstituteRequestCreateInput, InstituteRequestUncheckedCreateInput>
  }

  /**
   * InstituteRequest createMany
   */
  export type InstituteRequestCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many InstituteRequests.
     */
    data: InstituteRequestCreateManyInput | InstituteRequestCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * InstituteRequest createManyAndReturn
   */
  export type InstituteRequestCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstituteRequest
     */
    select?: InstituteRequestSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the InstituteRequest
     */
    omit?: InstituteRequestOmit<ExtArgs> | null
    /**
     * The data used to create many InstituteRequests.
     */
    data: InstituteRequestCreateManyInput | InstituteRequestCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * InstituteRequest update
   */
  export type InstituteRequestUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstituteRequest
     */
    select?: InstituteRequestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InstituteRequest
     */
    omit?: InstituteRequestOmit<ExtArgs> | null
    /**
     * The data needed to update a InstituteRequest.
     */
    data: XOR<InstituteRequestUpdateInput, InstituteRequestUncheckedUpdateInput>
    /**
     * Choose, which InstituteRequest to update.
     */
    where: InstituteRequestWhereUniqueInput
  }

  /**
   * InstituteRequest updateMany
   */
  export type InstituteRequestUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update InstituteRequests.
     */
    data: XOR<InstituteRequestUpdateManyMutationInput, InstituteRequestUncheckedUpdateManyInput>
    /**
     * Filter which InstituteRequests to update
     */
    where?: InstituteRequestWhereInput
    /**
     * Limit how many InstituteRequests to update.
     */
    limit?: number
  }

  /**
   * InstituteRequest updateManyAndReturn
   */
  export type InstituteRequestUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstituteRequest
     */
    select?: InstituteRequestSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the InstituteRequest
     */
    omit?: InstituteRequestOmit<ExtArgs> | null
    /**
     * The data used to update InstituteRequests.
     */
    data: XOR<InstituteRequestUpdateManyMutationInput, InstituteRequestUncheckedUpdateManyInput>
    /**
     * Filter which InstituteRequests to update
     */
    where?: InstituteRequestWhereInput
    /**
     * Limit how many InstituteRequests to update.
     */
    limit?: number
  }

  /**
   * InstituteRequest upsert
   */
  export type InstituteRequestUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstituteRequest
     */
    select?: InstituteRequestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InstituteRequest
     */
    omit?: InstituteRequestOmit<ExtArgs> | null
    /**
     * The filter to search for the InstituteRequest to update in case it exists.
     */
    where: InstituteRequestWhereUniqueInput
    /**
     * In case the InstituteRequest found by the `where` argument doesn't exist, create a new InstituteRequest with this data.
     */
    create: XOR<InstituteRequestCreateInput, InstituteRequestUncheckedCreateInput>
    /**
     * In case the InstituteRequest was found with the provided `where` argument, update it with this data.
     */
    update: XOR<InstituteRequestUpdateInput, InstituteRequestUncheckedUpdateInput>
  }

  /**
   * InstituteRequest delete
   */
  export type InstituteRequestDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstituteRequest
     */
    select?: InstituteRequestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InstituteRequest
     */
    omit?: InstituteRequestOmit<ExtArgs> | null
    /**
     * Filter which InstituteRequest to delete.
     */
    where: InstituteRequestWhereUniqueInput
  }

  /**
   * InstituteRequest deleteMany
   */
  export type InstituteRequestDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which InstituteRequests to delete
     */
    where?: InstituteRequestWhereInput
    /**
     * Limit how many InstituteRequests to delete.
     */
    limit?: number
  }

  /**
   * InstituteRequest without action
   */
  export type InstituteRequestDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstituteRequest
     */
    select?: InstituteRequestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InstituteRequest
     */
    omit?: InstituteRequestOmit<ExtArgs> | null
  }


  /**
   * Model Institute
   */

  export type AggregateInstitute = {
    _count: InstituteCountAggregateOutputType | null
    _avg: InstituteAvgAggregateOutputType | null
    _sum: InstituteSumAggregateOutputType | null
    _min: InstituteMinAggregateOutputType | null
    _max: InstituteMaxAggregateOutputType | null
  }

  export type InstituteAvgAggregateOutputType = {
    seqNumber: number | null
  }

  export type InstituteSumAggregateOutputType = {
    seqNumber: number | null
  }

  export type InstituteMinAggregateOutputType = {
    id: string | null
    seqNumber: number | null
    name: string | null
    slug: string | null
    schemaName: string | null
    logoUrl: string | null
    shortDescription: string | null
    email: string | null
    phone: string | null
    address: string | null
    isPublishedOnWeb: boolean | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type InstituteMaxAggregateOutputType = {
    id: string | null
    seqNumber: number | null
    name: string | null
    slug: string | null
    schemaName: string | null
    logoUrl: string | null
    shortDescription: string | null
    email: string | null
    phone: string | null
    address: string | null
    isPublishedOnWeb: boolean | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type InstituteCountAggregateOutputType = {
    id: number
    seqNumber: number
    name: number
    slug: number
    schemaName: number
    logoUrl: number
    shortDescription: number
    email: number
    phone: number
    address: number
    isPublishedOnWeb: number
    isActive: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type InstituteAvgAggregateInputType = {
    seqNumber?: true
  }

  export type InstituteSumAggregateInputType = {
    seqNumber?: true
  }

  export type InstituteMinAggregateInputType = {
    id?: true
    seqNumber?: true
    name?: true
    slug?: true
    schemaName?: true
    logoUrl?: true
    shortDescription?: true
    email?: true
    phone?: true
    address?: true
    isPublishedOnWeb?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type InstituteMaxAggregateInputType = {
    id?: true
    seqNumber?: true
    name?: true
    slug?: true
    schemaName?: true
    logoUrl?: true
    shortDescription?: true
    email?: true
    phone?: true
    address?: true
    isPublishedOnWeb?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type InstituteCountAggregateInputType = {
    id?: true
    seqNumber?: true
    name?: true
    slug?: true
    schemaName?: true
    logoUrl?: true
    shortDescription?: true
    email?: true
    phone?: true
    address?: true
    isPublishedOnWeb?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type InstituteAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Institute to aggregate.
     */
    where?: InstituteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Institutes to fetch.
     */
    orderBy?: InstituteOrderByWithRelationInput | InstituteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: InstituteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Institutes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Institutes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Institutes
    **/
    _count?: true | InstituteCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: InstituteAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: InstituteSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: InstituteMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: InstituteMaxAggregateInputType
  }

  export type GetInstituteAggregateType<T extends InstituteAggregateArgs> = {
        [P in keyof T & keyof AggregateInstitute]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateInstitute[P]>
      : GetScalarType<T[P], AggregateInstitute[P]>
  }




  export type InstituteGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InstituteWhereInput
    orderBy?: InstituteOrderByWithAggregationInput | InstituteOrderByWithAggregationInput[]
    by: InstituteScalarFieldEnum[] | InstituteScalarFieldEnum
    having?: InstituteScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: InstituteCountAggregateInputType | true
    _avg?: InstituteAvgAggregateInputType
    _sum?: InstituteSumAggregateInputType
    _min?: InstituteMinAggregateInputType
    _max?: InstituteMaxAggregateInputType
  }

  export type InstituteGroupByOutputType = {
    id: string
    seqNumber: number
    name: string
    slug: string
    schemaName: string
    logoUrl: string | null
    shortDescription: string | null
    email: string | null
    phone: string | null
    address: string | null
    isPublishedOnWeb: boolean
    isActive: boolean
    createdAt: Date
    updatedAt: Date
    _count: InstituteCountAggregateOutputType | null
    _avg: InstituteAvgAggregateOutputType | null
    _sum: InstituteSumAggregateOutputType | null
    _min: InstituteMinAggregateOutputType | null
    _max: InstituteMaxAggregateOutputType | null
  }

  type GetInstituteGroupByPayload<T extends InstituteGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<InstituteGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof InstituteGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], InstituteGroupByOutputType[P]>
            : GetScalarType<T[P], InstituteGroupByOutputType[P]>
        }
      >
    >


  export type InstituteSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    seqNumber?: boolean
    name?: boolean
    slug?: boolean
    schemaName?: boolean
    logoUrl?: boolean
    shortDescription?: boolean
    email?: boolean
    phone?: boolean
    address?: boolean
    isPublishedOnWeb?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["institute"]>

  export type InstituteSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    seqNumber?: boolean
    name?: boolean
    slug?: boolean
    schemaName?: boolean
    logoUrl?: boolean
    shortDescription?: boolean
    email?: boolean
    phone?: boolean
    address?: boolean
    isPublishedOnWeb?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["institute"]>

  export type InstituteSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    seqNumber?: boolean
    name?: boolean
    slug?: boolean
    schemaName?: boolean
    logoUrl?: boolean
    shortDescription?: boolean
    email?: boolean
    phone?: boolean
    address?: boolean
    isPublishedOnWeb?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["institute"]>

  export type InstituteSelectScalar = {
    id?: boolean
    seqNumber?: boolean
    name?: boolean
    slug?: boolean
    schemaName?: boolean
    logoUrl?: boolean
    shortDescription?: boolean
    email?: boolean
    phone?: boolean
    address?: boolean
    isPublishedOnWeb?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type InstituteOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "seqNumber" | "name" | "slug" | "schemaName" | "logoUrl" | "shortDescription" | "email" | "phone" | "address" | "isPublishedOnWeb" | "isActive" | "createdAt" | "updatedAt", ExtArgs["result"]["institute"]>

  export type $InstitutePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Institute"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      seqNumber: number
      name: string
      slug: string
      schemaName: string
      logoUrl: string | null
      shortDescription: string | null
      email: string | null
      phone: string | null
      address: string | null
      isPublishedOnWeb: boolean
      isActive: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["institute"]>
    composites: {}
  }

  type InstituteGetPayload<S extends boolean | null | undefined | InstituteDefaultArgs> = $Result.GetResult<Prisma.$InstitutePayload, S>

  type InstituteCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<InstituteFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: InstituteCountAggregateInputType | true
    }

  export interface InstituteDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Institute'], meta: { name: 'Institute' } }
    /**
     * Find zero or one Institute that matches the filter.
     * @param {InstituteFindUniqueArgs} args - Arguments to find a Institute
     * @example
     * // Get one Institute
     * const institute = await prisma.institute.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends InstituteFindUniqueArgs>(args: SelectSubset<T, InstituteFindUniqueArgs<ExtArgs>>): Prisma__InstituteClient<$Result.GetResult<Prisma.$InstitutePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Institute that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {InstituteFindUniqueOrThrowArgs} args - Arguments to find a Institute
     * @example
     * // Get one Institute
     * const institute = await prisma.institute.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends InstituteFindUniqueOrThrowArgs>(args: SelectSubset<T, InstituteFindUniqueOrThrowArgs<ExtArgs>>): Prisma__InstituteClient<$Result.GetResult<Prisma.$InstitutePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Institute that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstituteFindFirstArgs} args - Arguments to find a Institute
     * @example
     * // Get one Institute
     * const institute = await prisma.institute.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends InstituteFindFirstArgs>(args?: SelectSubset<T, InstituteFindFirstArgs<ExtArgs>>): Prisma__InstituteClient<$Result.GetResult<Prisma.$InstitutePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Institute that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstituteFindFirstOrThrowArgs} args - Arguments to find a Institute
     * @example
     * // Get one Institute
     * const institute = await prisma.institute.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends InstituteFindFirstOrThrowArgs>(args?: SelectSubset<T, InstituteFindFirstOrThrowArgs<ExtArgs>>): Prisma__InstituteClient<$Result.GetResult<Prisma.$InstitutePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Institutes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstituteFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Institutes
     * const institutes = await prisma.institute.findMany()
     * 
     * // Get first 10 Institutes
     * const institutes = await prisma.institute.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const instituteWithIdOnly = await prisma.institute.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends InstituteFindManyArgs>(args?: SelectSubset<T, InstituteFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InstitutePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Institute.
     * @param {InstituteCreateArgs} args - Arguments to create a Institute.
     * @example
     * // Create one Institute
     * const Institute = await prisma.institute.create({
     *   data: {
     *     // ... data to create a Institute
     *   }
     * })
     * 
     */
    create<T extends InstituteCreateArgs>(args: SelectSubset<T, InstituteCreateArgs<ExtArgs>>): Prisma__InstituteClient<$Result.GetResult<Prisma.$InstitutePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Institutes.
     * @param {InstituteCreateManyArgs} args - Arguments to create many Institutes.
     * @example
     * // Create many Institutes
     * const institute = await prisma.institute.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends InstituteCreateManyArgs>(args?: SelectSubset<T, InstituteCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Institutes and returns the data saved in the database.
     * @param {InstituteCreateManyAndReturnArgs} args - Arguments to create many Institutes.
     * @example
     * // Create many Institutes
     * const institute = await prisma.institute.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Institutes and only return the `id`
     * const instituteWithIdOnly = await prisma.institute.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends InstituteCreateManyAndReturnArgs>(args?: SelectSubset<T, InstituteCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InstitutePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Institute.
     * @param {InstituteDeleteArgs} args - Arguments to delete one Institute.
     * @example
     * // Delete one Institute
     * const Institute = await prisma.institute.delete({
     *   where: {
     *     // ... filter to delete one Institute
     *   }
     * })
     * 
     */
    delete<T extends InstituteDeleteArgs>(args: SelectSubset<T, InstituteDeleteArgs<ExtArgs>>): Prisma__InstituteClient<$Result.GetResult<Prisma.$InstitutePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Institute.
     * @param {InstituteUpdateArgs} args - Arguments to update one Institute.
     * @example
     * // Update one Institute
     * const institute = await prisma.institute.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends InstituteUpdateArgs>(args: SelectSubset<T, InstituteUpdateArgs<ExtArgs>>): Prisma__InstituteClient<$Result.GetResult<Prisma.$InstitutePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Institutes.
     * @param {InstituteDeleteManyArgs} args - Arguments to filter Institutes to delete.
     * @example
     * // Delete a few Institutes
     * const { count } = await prisma.institute.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends InstituteDeleteManyArgs>(args?: SelectSubset<T, InstituteDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Institutes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstituteUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Institutes
     * const institute = await prisma.institute.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends InstituteUpdateManyArgs>(args: SelectSubset<T, InstituteUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Institutes and returns the data updated in the database.
     * @param {InstituteUpdateManyAndReturnArgs} args - Arguments to update many Institutes.
     * @example
     * // Update many Institutes
     * const institute = await prisma.institute.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Institutes and only return the `id`
     * const instituteWithIdOnly = await prisma.institute.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends InstituteUpdateManyAndReturnArgs>(args: SelectSubset<T, InstituteUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InstitutePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Institute.
     * @param {InstituteUpsertArgs} args - Arguments to update or create a Institute.
     * @example
     * // Update or create a Institute
     * const institute = await prisma.institute.upsert({
     *   create: {
     *     // ... data to create a Institute
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Institute we want to update
     *   }
     * })
     */
    upsert<T extends InstituteUpsertArgs>(args: SelectSubset<T, InstituteUpsertArgs<ExtArgs>>): Prisma__InstituteClient<$Result.GetResult<Prisma.$InstitutePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Institutes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstituteCountArgs} args - Arguments to filter Institutes to count.
     * @example
     * // Count the number of Institutes
     * const count = await prisma.institute.count({
     *   where: {
     *     // ... the filter for the Institutes we want to count
     *   }
     * })
    **/
    count<T extends InstituteCountArgs>(
      args?: Subset<T, InstituteCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], InstituteCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Institute.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstituteAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends InstituteAggregateArgs>(args: Subset<T, InstituteAggregateArgs>): Prisma.PrismaPromise<GetInstituteAggregateType<T>>

    /**
     * Group by Institute.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstituteGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends InstituteGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: InstituteGroupByArgs['orderBy'] }
        : { orderBy?: InstituteGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, InstituteGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetInstituteGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Institute model
   */
  readonly fields: InstituteFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Institute.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__InstituteClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Institute model
   */
  interface InstituteFieldRefs {
    readonly id: FieldRef<"Institute", 'String'>
    readonly seqNumber: FieldRef<"Institute", 'Int'>
    readonly name: FieldRef<"Institute", 'String'>
    readonly slug: FieldRef<"Institute", 'String'>
    readonly schemaName: FieldRef<"Institute", 'String'>
    readonly logoUrl: FieldRef<"Institute", 'String'>
    readonly shortDescription: FieldRef<"Institute", 'String'>
    readonly email: FieldRef<"Institute", 'String'>
    readonly phone: FieldRef<"Institute", 'String'>
    readonly address: FieldRef<"Institute", 'String'>
    readonly isPublishedOnWeb: FieldRef<"Institute", 'Boolean'>
    readonly isActive: FieldRef<"Institute", 'Boolean'>
    readonly createdAt: FieldRef<"Institute", 'DateTime'>
    readonly updatedAt: FieldRef<"Institute", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Institute findUnique
   */
  export type InstituteFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Institute
     */
    select?: InstituteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Institute
     */
    omit?: InstituteOmit<ExtArgs> | null
    /**
     * Filter, which Institute to fetch.
     */
    where: InstituteWhereUniqueInput
  }

  /**
   * Institute findUniqueOrThrow
   */
  export type InstituteFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Institute
     */
    select?: InstituteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Institute
     */
    omit?: InstituteOmit<ExtArgs> | null
    /**
     * Filter, which Institute to fetch.
     */
    where: InstituteWhereUniqueInput
  }

  /**
   * Institute findFirst
   */
  export type InstituteFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Institute
     */
    select?: InstituteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Institute
     */
    omit?: InstituteOmit<ExtArgs> | null
    /**
     * Filter, which Institute to fetch.
     */
    where?: InstituteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Institutes to fetch.
     */
    orderBy?: InstituteOrderByWithRelationInput | InstituteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Institutes.
     */
    cursor?: InstituteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Institutes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Institutes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Institutes.
     */
    distinct?: InstituteScalarFieldEnum | InstituteScalarFieldEnum[]
  }

  /**
   * Institute findFirstOrThrow
   */
  export type InstituteFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Institute
     */
    select?: InstituteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Institute
     */
    omit?: InstituteOmit<ExtArgs> | null
    /**
     * Filter, which Institute to fetch.
     */
    where?: InstituteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Institutes to fetch.
     */
    orderBy?: InstituteOrderByWithRelationInput | InstituteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Institutes.
     */
    cursor?: InstituteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Institutes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Institutes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Institutes.
     */
    distinct?: InstituteScalarFieldEnum | InstituteScalarFieldEnum[]
  }

  /**
   * Institute findMany
   */
  export type InstituteFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Institute
     */
    select?: InstituteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Institute
     */
    omit?: InstituteOmit<ExtArgs> | null
    /**
     * Filter, which Institutes to fetch.
     */
    where?: InstituteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Institutes to fetch.
     */
    orderBy?: InstituteOrderByWithRelationInput | InstituteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Institutes.
     */
    cursor?: InstituteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Institutes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Institutes.
     */
    skip?: number
    distinct?: InstituteScalarFieldEnum | InstituteScalarFieldEnum[]
  }

  /**
   * Institute create
   */
  export type InstituteCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Institute
     */
    select?: InstituteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Institute
     */
    omit?: InstituteOmit<ExtArgs> | null
    /**
     * The data needed to create a Institute.
     */
    data: XOR<InstituteCreateInput, InstituteUncheckedCreateInput>
  }

  /**
   * Institute createMany
   */
  export type InstituteCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Institutes.
     */
    data: InstituteCreateManyInput | InstituteCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Institute createManyAndReturn
   */
  export type InstituteCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Institute
     */
    select?: InstituteSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Institute
     */
    omit?: InstituteOmit<ExtArgs> | null
    /**
     * The data used to create many Institutes.
     */
    data: InstituteCreateManyInput | InstituteCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Institute update
   */
  export type InstituteUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Institute
     */
    select?: InstituteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Institute
     */
    omit?: InstituteOmit<ExtArgs> | null
    /**
     * The data needed to update a Institute.
     */
    data: XOR<InstituteUpdateInput, InstituteUncheckedUpdateInput>
    /**
     * Choose, which Institute to update.
     */
    where: InstituteWhereUniqueInput
  }

  /**
   * Institute updateMany
   */
  export type InstituteUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Institutes.
     */
    data: XOR<InstituteUpdateManyMutationInput, InstituteUncheckedUpdateManyInput>
    /**
     * Filter which Institutes to update
     */
    where?: InstituteWhereInput
    /**
     * Limit how many Institutes to update.
     */
    limit?: number
  }

  /**
   * Institute updateManyAndReturn
   */
  export type InstituteUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Institute
     */
    select?: InstituteSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Institute
     */
    omit?: InstituteOmit<ExtArgs> | null
    /**
     * The data used to update Institutes.
     */
    data: XOR<InstituteUpdateManyMutationInput, InstituteUncheckedUpdateManyInput>
    /**
     * Filter which Institutes to update
     */
    where?: InstituteWhereInput
    /**
     * Limit how many Institutes to update.
     */
    limit?: number
  }

  /**
   * Institute upsert
   */
  export type InstituteUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Institute
     */
    select?: InstituteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Institute
     */
    omit?: InstituteOmit<ExtArgs> | null
    /**
     * The filter to search for the Institute to update in case it exists.
     */
    where: InstituteWhereUniqueInput
    /**
     * In case the Institute found by the `where` argument doesn't exist, create a new Institute with this data.
     */
    create: XOR<InstituteCreateInput, InstituteUncheckedCreateInput>
    /**
     * In case the Institute was found with the provided `where` argument, update it with this data.
     */
    update: XOR<InstituteUpdateInput, InstituteUncheckedUpdateInput>
  }

  /**
   * Institute delete
   */
  export type InstituteDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Institute
     */
    select?: InstituteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Institute
     */
    omit?: InstituteOmit<ExtArgs> | null
    /**
     * Filter which Institute to delete.
     */
    where: InstituteWhereUniqueInput
  }

  /**
   * Institute deleteMany
   */
  export type InstituteDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Institutes to delete
     */
    where?: InstituteWhereInput
    /**
     * Limit how many Institutes to delete.
     */
    limit?: number
  }

  /**
   * Institute without action
   */
  export type InstituteDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Institute
     */
    select?: InstituteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Institute
     */
    omit?: InstituteOmit<ExtArgs> | null
  }


  /**
   * Model PricingTemplate
   */

  export type AggregatePricingTemplate = {
    _count: PricingTemplateCountAggregateOutputType | null
    _avg: PricingTemplateAvgAggregateOutputType | null
    _sum: PricingTemplateSumAggregateOutputType | null
    _min: PricingTemplateMinAggregateOutputType | null
    _max: PricingTemplateMaxAggregateOutputType | null
  }

  export type PricingTemplateAvgAggregateOutputType = {
    perStudentFee: Decimal | null
  }

  export type PricingTemplateSumAggregateOutputType = {
    perStudentFee: Decimal | null
  }

  export type PricingTemplateMinAggregateOutputType = {
    id: string | null
    name: string | null
    currency: string | null
    perStudentFee: Decimal | null
    isInstallment: boolean | null
    description: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type PricingTemplateMaxAggregateOutputType = {
    id: string | null
    name: string | null
    currency: string | null
    perStudentFee: Decimal | null
    isInstallment: boolean | null
    description: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type PricingTemplateCountAggregateOutputType = {
    id: number
    name: number
    currency: number
    perStudentFee: number
    isInstallment: number
    description: number
    isActive: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type PricingTemplateAvgAggregateInputType = {
    perStudentFee?: true
  }

  export type PricingTemplateSumAggregateInputType = {
    perStudentFee?: true
  }

  export type PricingTemplateMinAggregateInputType = {
    id?: true
    name?: true
    currency?: true
    perStudentFee?: true
    isInstallment?: true
    description?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type PricingTemplateMaxAggregateInputType = {
    id?: true
    name?: true
    currency?: true
    perStudentFee?: true
    isInstallment?: true
    description?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type PricingTemplateCountAggregateInputType = {
    id?: true
    name?: true
    currency?: true
    perStudentFee?: true
    isInstallment?: true
    description?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type PricingTemplateAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PricingTemplate to aggregate.
     */
    where?: PricingTemplateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PricingTemplates to fetch.
     */
    orderBy?: PricingTemplateOrderByWithRelationInput | PricingTemplateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PricingTemplateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PricingTemplates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PricingTemplates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PricingTemplates
    **/
    _count?: true | PricingTemplateCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PricingTemplateAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PricingTemplateSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PricingTemplateMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PricingTemplateMaxAggregateInputType
  }

  export type GetPricingTemplateAggregateType<T extends PricingTemplateAggregateArgs> = {
        [P in keyof T & keyof AggregatePricingTemplate]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePricingTemplate[P]>
      : GetScalarType<T[P], AggregatePricingTemplate[P]>
  }




  export type PricingTemplateGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PricingTemplateWhereInput
    orderBy?: PricingTemplateOrderByWithAggregationInput | PricingTemplateOrderByWithAggregationInput[]
    by: PricingTemplateScalarFieldEnum[] | PricingTemplateScalarFieldEnum
    having?: PricingTemplateScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PricingTemplateCountAggregateInputType | true
    _avg?: PricingTemplateAvgAggregateInputType
    _sum?: PricingTemplateSumAggregateInputType
    _min?: PricingTemplateMinAggregateInputType
    _max?: PricingTemplateMaxAggregateInputType
  }

  export type PricingTemplateGroupByOutputType = {
    id: string
    name: string
    currency: string
    perStudentFee: Decimal
    isInstallment: boolean
    description: string | null
    isActive: boolean
    createdAt: Date
    updatedAt: Date
    _count: PricingTemplateCountAggregateOutputType | null
    _avg: PricingTemplateAvgAggregateOutputType | null
    _sum: PricingTemplateSumAggregateOutputType | null
    _min: PricingTemplateMinAggregateOutputType | null
    _max: PricingTemplateMaxAggregateOutputType | null
  }

  type GetPricingTemplateGroupByPayload<T extends PricingTemplateGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PricingTemplateGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PricingTemplateGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PricingTemplateGroupByOutputType[P]>
            : GetScalarType<T[P], PricingTemplateGroupByOutputType[P]>
        }
      >
    >


  export type PricingTemplateSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    currency?: boolean
    perStudentFee?: boolean
    isInstallment?: boolean
    description?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    installments?: boolean | PricingTemplate$installmentsArgs<ExtArgs>
    _count?: boolean | PricingTemplateCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["pricingTemplate"]>

  export type PricingTemplateSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    currency?: boolean
    perStudentFee?: boolean
    isInstallment?: boolean
    description?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["pricingTemplate"]>

  export type PricingTemplateSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    currency?: boolean
    perStudentFee?: boolean
    isInstallment?: boolean
    description?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["pricingTemplate"]>

  export type PricingTemplateSelectScalar = {
    id?: boolean
    name?: boolean
    currency?: boolean
    perStudentFee?: boolean
    isInstallment?: boolean
    description?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type PricingTemplateOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "currency" | "perStudentFee" | "isInstallment" | "description" | "isActive" | "createdAt" | "updatedAt", ExtArgs["result"]["pricingTemplate"]>
  export type PricingTemplateInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    installments?: boolean | PricingTemplate$installmentsArgs<ExtArgs>
    _count?: boolean | PricingTemplateCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type PricingTemplateIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type PricingTemplateIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $PricingTemplatePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PricingTemplate"
    objects: {
      installments: Prisma.$PricingInstallmentPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      currency: string
      perStudentFee: Prisma.Decimal
      isInstallment: boolean
      description: string | null
      isActive: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["pricingTemplate"]>
    composites: {}
  }

  type PricingTemplateGetPayload<S extends boolean | null | undefined | PricingTemplateDefaultArgs> = $Result.GetResult<Prisma.$PricingTemplatePayload, S>

  type PricingTemplateCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PricingTemplateFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PricingTemplateCountAggregateInputType | true
    }

  export interface PricingTemplateDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PricingTemplate'], meta: { name: 'PricingTemplate' } }
    /**
     * Find zero or one PricingTemplate that matches the filter.
     * @param {PricingTemplateFindUniqueArgs} args - Arguments to find a PricingTemplate
     * @example
     * // Get one PricingTemplate
     * const pricingTemplate = await prisma.pricingTemplate.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PricingTemplateFindUniqueArgs>(args: SelectSubset<T, PricingTemplateFindUniqueArgs<ExtArgs>>): Prisma__PricingTemplateClient<$Result.GetResult<Prisma.$PricingTemplatePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PricingTemplate that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PricingTemplateFindUniqueOrThrowArgs} args - Arguments to find a PricingTemplate
     * @example
     * // Get one PricingTemplate
     * const pricingTemplate = await prisma.pricingTemplate.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PricingTemplateFindUniqueOrThrowArgs>(args: SelectSubset<T, PricingTemplateFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PricingTemplateClient<$Result.GetResult<Prisma.$PricingTemplatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PricingTemplate that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PricingTemplateFindFirstArgs} args - Arguments to find a PricingTemplate
     * @example
     * // Get one PricingTemplate
     * const pricingTemplate = await prisma.pricingTemplate.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PricingTemplateFindFirstArgs>(args?: SelectSubset<T, PricingTemplateFindFirstArgs<ExtArgs>>): Prisma__PricingTemplateClient<$Result.GetResult<Prisma.$PricingTemplatePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PricingTemplate that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PricingTemplateFindFirstOrThrowArgs} args - Arguments to find a PricingTemplate
     * @example
     * // Get one PricingTemplate
     * const pricingTemplate = await prisma.pricingTemplate.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PricingTemplateFindFirstOrThrowArgs>(args?: SelectSubset<T, PricingTemplateFindFirstOrThrowArgs<ExtArgs>>): Prisma__PricingTemplateClient<$Result.GetResult<Prisma.$PricingTemplatePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PricingTemplates that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PricingTemplateFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PricingTemplates
     * const pricingTemplates = await prisma.pricingTemplate.findMany()
     * 
     * // Get first 10 PricingTemplates
     * const pricingTemplates = await prisma.pricingTemplate.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const pricingTemplateWithIdOnly = await prisma.pricingTemplate.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PricingTemplateFindManyArgs>(args?: SelectSubset<T, PricingTemplateFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PricingTemplatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PricingTemplate.
     * @param {PricingTemplateCreateArgs} args - Arguments to create a PricingTemplate.
     * @example
     * // Create one PricingTemplate
     * const PricingTemplate = await prisma.pricingTemplate.create({
     *   data: {
     *     // ... data to create a PricingTemplate
     *   }
     * })
     * 
     */
    create<T extends PricingTemplateCreateArgs>(args: SelectSubset<T, PricingTemplateCreateArgs<ExtArgs>>): Prisma__PricingTemplateClient<$Result.GetResult<Prisma.$PricingTemplatePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PricingTemplates.
     * @param {PricingTemplateCreateManyArgs} args - Arguments to create many PricingTemplates.
     * @example
     * // Create many PricingTemplates
     * const pricingTemplate = await prisma.pricingTemplate.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PricingTemplateCreateManyArgs>(args?: SelectSubset<T, PricingTemplateCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PricingTemplates and returns the data saved in the database.
     * @param {PricingTemplateCreateManyAndReturnArgs} args - Arguments to create many PricingTemplates.
     * @example
     * // Create many PricingTemplates
     * const pricingTemplate = await prisma.pricingTemplate.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PricingTemplates and only return the `id`
     * const pricingTemplateWithIdOnly = await prisma.pricingTemplate.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PricingTemplateCreateManyAndReturnArgs>(args?: SelectSubset<T, PricingTemplateCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PricingTemplatePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PricingTemplate.
     * @param {PricingTemplateDeleteArgs} args - Arguments to delete one PricingTemplate.
     * @example
     * // Delete one PricingTemplate
     * const PricingTemplate = await prisma.pricingTemplate.delete({
     *   where: {
     *     // ... filter to delete one PricingTemplate
     *   }
     * })
     * 
     */
    delete<T extends PricingTemplateDeleteArgs>(args: SelectSubset<T, PricingTemplateDeleteArgs<ExtArgs>>): Prisma__PricingTemplateClient<$Result.GetResult<Prisma.$PricingTemplatePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PricingTemplate.
     * @param {PricingTemplateUpdateArgs} args - Arguments to update one PricingTemplate.
     * @example
     * // Update one PricingTemplate
     * const pricingTemplate = await prisma.pricingTemplate.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PricingTemplateUpdateArgs>(args: SelectSubset<T, PricingTemplateUpdateArgs<ExtArgs>>): Prisma__PricingTemplateClient<$Result.GetResult<Prisma.$PricingTemplatePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PricingTemplates.
     * @param {PricingTemplateDeleteManyArgs} args - Arguments to filter PricingTemplates to delete.
     * @example
     * // Delete a few PricingTemplates
     * const { count } = await prisma.pricingTemplate.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PricingTemplateDeleteManyArgs>(args?: SelectSubset<T, PricingTemplateDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PricingTemplates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PricingTemplateUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PricingTemplates
     * const pricingTemplate = await prisma.pricingTemplate.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PricingTemplateUpdateManyArgs>(args: SelectSubset<T, PricingTemplateUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PricingTemplates and returns the data updated in the database.
     * @param {PricingTemplateUpdateManyAndReturnArgs} args - Arguments to update many PricingTemplates.
     * @example
     * // Update many PricingTemplates
     * const pricingTemplate = await prisma.pricingTemplate.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PricingTemplates and only return the `id`
     * const pricingTemplateWithIdOnly = await prisma.pricingTemplate.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PricingTemplateUpdateManyAndReturnArgs>(args: SelectSubset<T, PricingTemplateUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PricingTemplatePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PricingTemplate.
     * @param {PricingTemplateUpsertArgs} args - Arguments to update or create a PricingTemplate.
     * @example
     * // Update or create a PricingTemplate
     * const pricingTemplate = await prisma.pricingTemplate.upsert({
     *   create: {
     *     // ... data to create a PricingTemplate
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PricingTemplate we want to update
     *   }
     * })
     */
    upsert<T extends PricingTemplateUpsertArgs>(args: SelectSubset<T, PricingTemplateUpsertArgs<ExtArgs>>): Prisma__PricingTemplateClient<$Result.GetResult<Prisma.$PricingTemplatePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PricingTemplates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PricingTemplateCountArgs} args - Arguments to filter PricingTemplates to count.
     * @example
     * // Count the number of PricingTemplates
     * const count = await prisma.pricingTemplate.count({
     *   where: {
     *     // ... the filter for the PricingTemplates we want to count
     *   }
     * })
    **/
    count<T extends PricingTemplateCountArgs>(
      args?: Subset<T, PricingTemplateCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PricingTemplateCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PricingTemplate.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PricingTemplateAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PricingTemplateAggregateArgs>(args: Subset<T, PricingTemplateAggregateArgs>): Prisma.PrismaPromise<GetPricingTemplateAggregateType<T>>

    /**
     * Group by PricingTemplate.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PricingTemplateGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PricingTemplateGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PricingTemplateGroupByArgs['orderBy'] }
        : { orderBy?: PricingTemplateGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PricingTemplateGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPricingTemplateGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PricingTemplate model
   */
  readonly fields: PricingTemplateFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PricingTemplate.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PricingTemplateClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    installments<T extends PricingTemplate$installmentsArgs<ExtArgs> = {}>(args?: Subset<T, PricingTemplate$installmentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PricingInstallmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PricingTemplate model
   */
  interface PricingTemplateFieldRefs {
    readonly id: FieldRef<"PricingTemplate", 'String'>
    readonly name: FieldRef<"PricingTemplate", 'String'>
    readonly currency: FieldRef<"PricingTemplate", 'String'>
    readonly perStudentFee: FieldRef<"PricingTemplate", 'Decimal'>
    readonly isInstallment: FieldRef<"PricingTemplate", 'Boolean'>
    readonly description: FieldRef<"PricingTemplate", 'String'>
    readonly isActive: FieldRef<"PricingTemplate", 'Boolean'>
    readonly createdAt: FieldRef<"PricingTemplate", 'DateTime'>
    readonly updatedAt: FieldRef<"PricingTemplate", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PricingTemplate findUnique
   */
  export type PricingTemplateFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PricingTemplate
     */
    select?: PricingTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PricingTemplate
     */
    omit?: PricingTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PricingTemplateInclude<ExtArgs> | null
    /**
     * Filter, which PricingTemplate to fetch.
     */
    where: PricingTemplateWhereUniqueInput
  }

  /**
   * PricingTemplate findUniqueOrThrow
   */
  export type PricingTemplateFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PricingTemplate
     */
    select?: PricingTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PricingTemplate
     */
    omit?: PricingTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PricingTemplateInclude<ExtArgs> | null
    /**
     * Filter, which PricingTemplate to fetch.
     */
    where: PricingTemplateWhereUniqueInput
  }

  /**
   * PricingTemplate findFirst
   */
  export type PricingTemplateFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PricingTemplate
     */
    select?: PricingTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PricingTemplate
     */
    omit?: PricingTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PricingTemplateInclude<ExtArgs> | null
    /**
     * Filter, which PricingTemplate to fetch.
     */
    where?: PricingTemplateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PricingTemplates to fetch.
     */
    orderBy?: PricingTemplateOrderByWithRelationInput | PricingTemplateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PricingTemplates.
     */
    cursor?: PricingTemplateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PricingTemplates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PricingTemplates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PricingTemplates.
     */
    distinct?: PricingTemplateScalarFieldEnum | PricingTemplateScalarFieldEnum[]
  }

  /**
   * PricingTemplate findFirstOrThrow
   */
  export type PricingTemplateFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PricingTemplate
     */
    select?: PricingTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PricingTemplate
     */
    omit?: PricingTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PricingTemplateInclude<ExtArgs> | null
    /**
     * Filter, which PricingTemplate to fetch.
     */
    where?: PricingTemplateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PricingTemplates to fetch.
     */
    orderBy?: PricingTemplateOrderByWithRelationInput | PricingTemplateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PricingTemplates.
     */
    cursor?: PricingTemplateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PricingTemplates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PricingTemplates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PricingTemplates.
     */
    distinct?: PricingTemplateScalarFieldEnum | PricingTemplateScalarFieldEnum[]
  }

  /**
   * PricingTemplate findMany
   */
  export type PricingTemplateFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PricingTemplate
     */
    select?: PricingTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PricingTemplate
     */
    omit?: PricingTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PricingTemplateInclude<ExtArgs> | null
    /**
     * Filter, which PricingTemplates to fetch.
     */
    where?: PricingTemplateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PricingTemplates to fetch.
     */
    orderBy?: PricingTemplateOrderByWithRelationInput | PricingTemplateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PricingTemplates.
     */
    cursor?: PricingTemplateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PricingTemplates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PricingTemplates.
     */
    skip?: number
    distinct?: PricingTemplateScalarFieldEnum | PricingTemplateScalarFieldEnum[]
  }

  /**
   * PricingTemplate create
   */
  export type PricingTemplateCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PricingTemplate
     */
    select?: PricingTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PricingTemplate
     */
    omit?: PricingTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PricingTemplateInclude<ExtArgs> | null
    /**
     * The data needed to create a PricingTemplate.
     */
    data: XOR<PricingTemplateCreateInput, PricingTemplateUncheckedCreateInput>
  }

  /**
   * PricingTemplate createMany
   */
  export type PricingTemplateCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PricingTemplates.
     */
    data: PricingTemplateCreateManyInput | PricingTemplateCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PricingTemplate createManyAndReturn
   */
  export type PricingTemplateCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PricingTemplate
     */
    select?: PricingTemplateSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PricingTemplate
     */
    omit?: PricingTemplateOmit<ExtArgs> | null
    /**
     * The data used to create many PricingTemplates.
     */
    data: PricingTemplateCreateManyInput | PricingTemplateCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PricingTemplate update
   */
  export type PricingTemplateUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PricingTemplate
     */
    select?: PricingTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PricingTemplate
     */
    omit?: PricingTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PricingTemplateInclude<ExtArgs> | null
    /**
     * The data needed to update a PricingTemplate.
     */
    data: XOR<PricingTemplateUpdateInput, PricingTemplateUncheckedUpdateInput>
    /**
     * Choose, which PricingTemplate to update.
     */
    where: PricingTemplateWhereUniqueInput
  }

  /**
   * PricingTemplate updateMany
   */
  export type PricingTemplateUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PricingTemplates.
     */
    data: XOR<PricingTemplateUpdateManyMutationInput, PricingTemplateUncheckedUpdateManyInput>
    /**
     * Filter which PricingTemplates to update
     */
    where?: PricingTemplateWhereInput
    /**
     * Limit how many PricingTemplates to update.
     */
    limit?: number
  }

  /**
   * PricingTemplate updateManyAndReturn
   */
  export type PricingTemplateUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PricingTemplate
     */
    select?: PricingTemplateSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PricingTemplate
     */
    omit?: PricingTemplateOmit<ExtArgs> | null
    /**
     * The data used to update PricingTemplates.
     */
    data: XOR<PricingTemplateUpdateManyMutationInput, PricingTemplateUncheckedUpdateManyInput>
    /**
     * Filter which PricingTemplates to update
     */
    where?: PricingTemplateWhereInput
    /**
     * Limit how many PricingTemplates to update.
     */
    limit?: number
  }

  /**
   * PricingTemplate upsert
   */
  export type PricingTemplateUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PricingTemplate
     */
    select?: PricingTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PricingTemplate
     */
    omit?: PricingTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PricingTemplateInclude<ExtArgs> | null
    /**
     * The filter to search for the PricingTemplate to update in case it exists.
     */
    where: PricingTemplateWhereUniqueInput
    /**
     * In case the PricingTemplate found by the `where` argument doesn't exist, create a new PricingTemplate with this data.
     */
    create: XOR<PricingTemplateCreateInput, PricingTemplateUncheckedCreateInput>
    /**
     * In case the PricingTemplate was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PricingTemplateUpdateInput, PricingTemplateUncheckedUpdateInput>
  }

  /**
   * PricingTemplate delete
   */
  export type PricingTemplateDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PricingTemplate
     */
    select?: PricingTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PricingTemplate
     */
    omit?: PricingTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PricingTemplateInclude<ExtArgs> | null
    /**
     * Filter which PricingTemplate to delete.
     */
    where: PricingTemplateWhereUniqueInput
  }

  /**
   * PricingTemplate deleteMany
   */
  export type PricingTemplateDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PricingTemplates to delete
     */
    where?: PricingTemplateWhereInput
    /**
     * Limit how many PricingTemplates to delete.
     */
    limit?: number
  }

  /**
   * PricingTemplate.installments
   */
  export type PricingTemplate$installmentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PricingInstallment
     */
    select?: PricingInstallmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PricingInstallment
     */
    omit?: PricingInstallmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PricingInstallmentInclude<ExtArgs> | null
    where?: PricingInstallmentWhereInput
    orderBy?: PricingInstallmentOrderByWithRelationInput | PricingInstallmentOrderByWithRelationInput[]
    cursor?: PricingInstallmentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PricingInstallmentScalarFieldEnum | PricingInstallmentScalarFieldEnum[]
  }

  /**
   * PricingTemplate without action
   */
  export type PricingTemplateDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PricingTemplate
     */
    select?: PricingTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PricingTemplate
     */
    omit?: PricingTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PricingTemplateInclude<ExtArgs> | null
  }


  /**
   * Model PricingInstallment
   */

  export type AggregatePricingInstallment = {
    _count: PricingInstallmentCountAggregateOutputType | null
    _avg: PricingInstallmentAvgAggregateOutputType | null
    _sum: PricingInstallmentSumAggregateOutputType | null
    _min: PricingInstallmentMinAggregateOutputType | null
    _max: PricingInstallmentMaxAggregateOutputType | null
  }

  export type PricingInstallmentAvgAggregateOutputType = {
    monthNumber: number | null
    amount: Decimal | null
  }

  export type PricingInstallmentSumAggregateOutputType = {
    monthNumber: number | null
    amount: Decimal | null
  }

  export type PricingInstallmentMinAggregateOutputType = {
    id: string | null
    templateId: string | null
    monthNumber: number | null
    amount: Decimal | null
    label: string | null
  }

  export type PricingInstallmentMaxAggregateOutputType = {
    id: string | null
    templateId: string | null
    monthNumber: number | null
    amount: Decimal | null
    label: string | null
  }

  export type PricingInstallmentCountAggregateOutputType = {
    id: number
    templateId: number
    monthNumber: number
    amount: number
    label: number
    _all: number
  }


  export type PricingInstallmentAvgAggregateInputType = {
    monthNumber?: true
    amount?: true
  }

  export type PricingInstallmentSumAggregateInputType = {
    monthNumber?: true
    amount?: true
  }

  export type PricingInstallmentMinAggregateInputType = {
    id?: true
    templateId?: true
    monthNumber?: true
    amount?: true
    label?: true
  }

  export type PricingInstallmentMaxAggregateInputType = {
    id?: true
    templateId?: true
    monthNumber?: true
    amount?: true
    label?: true
  }

  export type PricingInstallmentCountAggregateInputType = {
    id?: true
    templateId?: true
    monthNumber?: true
    amount?: true
    label?: true
    _all?: true
  }

  export type PricingInstallmentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PricingInstallment to aggregate.
     */
    where?: PricingInstallmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PricingInstallments to fetch.
     */
    orderBy?: PricingInstallmentOrderByWithRelationInput | PricingInstallmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PricingInstallmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PricingInstallments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PricingInstallments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PricingInstallments
    **/
    _count?: true | PricingInstallmentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PricingInstallmentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PricingInstallmentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PricingInstallmentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PricingInstallmentMaxAggregateInputType
  }

  export type GetPricingInstallmentAggregateType<T extends PricingInstallmentAggregateArgs> = {
        [P in keyof T & keyof AggregatePricingInstallment]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePricingInstallment[P]>
      : GetScalarType<T[P], AggregatePricingInstallment[P]>
  }




  export type PricingInstallmentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PricingInstallmentWhereInput
    orderBy?: PricingInstallmentOrderByWithAggregationInput | PricingInstallmentOrderByWithAggregationInput[]
    by: PricingInstallmentScalarFieldEnum[] | PricingInstallmentScalarFieldEnum
    having?: PricingInstallmentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PricingInstallmentCountAggregateInputType | true
    _avg?: PricingInstallmentAvgAggregateInputType
    _sum?: PricingInstallmentSumAggregateInputType
    _min?: PricingInstallmentMinAggregateInputType
    _max?: PricingInstallmentMaxAggregateInputType
  }

  export type PricingInstallmentGroupByOutputType = {
    id: string
    templateId: string
    monthNumber: number
    amount: Decimal
    label: string | null
    _count: PricingInstallmentCountAggregateOutputType | null
    _avg: PricingInstallmentAvgAggregateOutputType | null
    _sum: PricingInstallmentSumAggregateOutputType | null
    _min: PricingInstallmentMinAggregateOutputType | null
    _max: PricingInstallmentMaxAggregateOutputType | null
  }

  type GetPricingInstallmentGroupByPayload<T extends PricingInstallmentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PricingInstallmentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PricingInstallmentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PricingInstallmentGroupByOutputType[P]>
            : GetScalarType<T[P], PricingInstallmentGroupByOutputType[P]>
        }
      >
    >


  export type PricingInstallmentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    templateId?: boolean
    monthNumber?: boolean
    amount?: boolean
    label?: boolean
    template?: boolean | PricingTemplateDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["pricingInstallment"]>

  export type PricingInstallmentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    templateId?: boolean
    monthNumber?: boolean
    amount?: boolean
    label?: boolean
    template?: boolean | PricingTemplateDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["pricingInstallment"]>

  export type PricingInstallmentSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    templateId?: boolean
    monthNumber?: boolean
    amount?: boolean
    label?: boolean
    template?: boolean | PricingTemplateDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["pricingInstallment"]>

  export type PricingInstallmentSelectScalar = {
    id?: boolean
    templateId?: boolean
    monthNumber?: boolean
    amount?: boolean
    label?: boolean
  }

  export type PricingInstallmentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "templateId" | "monthNumber" | "amount" | "label", ExtArgs["result"]["pricingInstallment"]>
  export type PricingInstallmentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    template?: boolean | PricingTemplateDefaultArgs<ExtArgs>
  }
  export type PricingInstallmentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    template?: boolean | PricingTemplateDefaultArgs<ExtArgs>
  }
  export type PricingInstallmentIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    template?: boolean | PricingTemplateDefaultArgs<ExtArgs>
  }

  export type $PricingInstallmentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PricingInstallment"
    objects: {
      template: Prisma.$PricingTemplatePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      templateId: string
      monthNumber: number
      amount: Prisma.Decimal
      label: string | null
    }, ExtArgs["result"]["pricingInstallment"]>
    composites: {}
  }

  type PricingInstallmentGetPayload<S extends boolean | null | undefined | PricingInstallmentDefaultArgs> = $Result.GetResult<Prisma.$PricingInstallmentPayload, S>

  type PricingInstallmentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PricingInstallmentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PricingInstallmentCountAggregateInputType | true
    }

  export interface PricingInstallmentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PricingInstallment'], meta: { name: 'PricingInstallment' } }
    /**
     * Find zero or one PricingInstallment that matches the filter.
     * @param {PricingInstallmentFindUniqueArgs} args - Arguments to find a PricingInstallment
     * @example
     * // Get one PricingInstallment
     * const pricingInstallment = await prisma.pricingInstallment.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PricingInstallmentFindUniqueArgs>(args: SelectSubset<T, PricingInstallmentFindUniqueArgs<ExtArgs>>): Prisma__PricingInstallmentClient<$Result.GetResult<Prisma.$PricingInstallmentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PricingInstallment that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PricingInstallmentFindUniqueOrThrowArgs} args - Arguments to find a PricingInstallment
     * @example
     * // Get one PricingInstallment
     * const pricingInstallment = await prisma.pricingInstallment.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PricingInstallmentFindUniqueOrThrowArgs>(args: SelectSubset<T, PricingInstallmentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PricingInstallmentClient<$Result.GetResult<Prisma.$PricingInstallmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PricingInstallment that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PricingInstallmentFindFirstArgs} args - Arguments to find a PricingInstallment
     * @example
     * // Get one PricingInstallment
     * const pricingInstallment = await prisma.pricingInstallment.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PricingInstallmentFindFirstArgs>(args?: SelectSubset<T, PricingInstallmentFindFirstArgs<ExtArgs>>): Prisma__PricingInstallmentClient<$Result.GetResult<Prisma.$PricingInstallmentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PricingInstallment that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PricingInstallmentFindFirstOrThrowArgs} args - Arguments to find a PricingInstallment
     * @example
     * // Get one PricingInstallment
     * const pricingInstallment = await prisma.pricingInstallment.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PricingInstallmentFindFirstOrThrowArgs>(args?: SelectSubset<T, PricingInstallmentFindFirstOrThrowArgs<ExtArgs>>): Prisma__PricingInstallmentClient<$Result.GetResult<Prisma.$PricingInstallmentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PricingInstallments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PricingInstallmentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PricingInstallments
     * const pricingInstallments = await prisma.pricingInstallment.findMany()
     * 
     * // Get first 10 PricingInstallments
     * const pricingInstallments = await prisma.pricingInstallment.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const pricingInstallmentWithIdOnly = await prisma.pricingInstallment.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PricingInstallmentFindManyArgs>(args?: SelectSubset<T, PricingInstallmentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PricingInstallmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PricingInstallment.
     * @param {PricingInstallmentCreateArgs} args - Arguments to create a PricingInstallment.
     * @example
     * // Create one PricingInstallment
     * const PricingInstallment = await prisma.pricingInstallment.create({
     *   data: {
     *     // ... data to create a PricingInstallment
     *   }
     * })
     * 
     */
    create<T extends PricingInstallmentCreateArgs>(args: SelectSubset<T, PricingInstallmentCreateArgs<ExtArgs>>): Prisma__PricingInstallmentClient<$Result.GetResult<Prisma.$PricingInstallmentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PricingInstallments.
     * @param {PricingInstallmentCreateManyArgs} args - Arguments to create many PricingInstallments.
     * @example
     * // Create many PricingInstallments
     * const pricingInstallment = await prisma.pricingInstallment.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PricingInstallmentCreateManyArgs>(args?: SelectSubset<T, PricingInstallmentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PricingInstallments and returns the data saved in the database.
     * @param {PricingInstallmentCreateManyAndReturnArgs} args - Arguments to create many PricingInstallments.
     * @example
     * // Create many PricingInstallments
     * const pricingInstallment = await prisma.pricingInstallment.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PricingInstallments and only return the `id`
     * const pricingInstallmentWithIdOnly = await prisma.pricingInstallment.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PricingInstallmentCreateManyAndReturnArgs>(args?: SelectSubset<T, PricingInstallmentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PricingInstallmentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PricingInstallment.
     * @param {PricingInstallmentDeleteArgs} args - Arguments to delete one PricingInstallment.
     * @example
     * // Delete one PricingInstallment
     * const PricingInstallment = await prisma.pricingInstallment.delete({
     *   where: {
     *     // ... filter to delete one PricingInstallment
     *   }
     * })
     * 
     */
    delete<T extends PricingInstallmentDeleteArgs>(args: SelectSubset<T, PricingInstallmentDeleteArgs<ExtArgs>>): Prisma__PricingInstallmentClient<$Result.GetResult<Prisma.$PricingInstallmentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PricingInstallment.
     * @param {PricingInstallmentUpdateArgs} args - Arguments to update one PricingInstallment.
     * @example
     * // Update one PricingInstallment
     * const pricingInstallment = await prisma.pricingInstallment.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PricingInstallmentUpdateArgs>(args: SelectSubset<T, PricingInstallmentUpdateArgs<ExtArgs>>): Prisma__PricingInstallmentClient<$Result.GetResult<Prisma.$PricingInstallmentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PricingInstallments.
     * @param {PricingInstallmentDeleteManyArgs} args - Arguments to filter PricingInstallments to delete.
     * @example
     * // Delete a few PricingInstallments
     * const { count } = await prisma.pricingInstallment.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PricingInstallmentDeleteManyArgs>(args?: SelectSubset<T, PricingInstallmentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PricingInstallments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PricingInstallmentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PricingInstallments
     * const pricingInstallment = await prisma.pricingInstallment.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PricingInstallmentUpdateManyArgs>(args: SelectSubset<T, PricingInstallmentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PricingInstallments and returns the data updated in the database.
     * @param {PricingInstallmentUpdateManyAndReturnArgs} args - Arguments to update many PricingInstallments.
     * @example
     * // Update many PricingInstallments
     * const pricingInstallment = await prisma.pricingInstallment.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PricingInstallments and only return the `id`
     * const pricingInstallmentWithIdOnly = await prisma.pricingInstallment.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PricingInstallmentUpdateManyAndReturnArgs>(args: SelectSubset<T, PricingInstallmentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PricingInstallmentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PricingInstallment.
     * @param {PricingInstallmentUpsertArgs} args - Arguments to update or create a PricingInstallment.
     * @example
     * // Update or create a PricingInstallment
     * const pricingInstallment = await prisma.pricingInstallment.upsert({
     *   create: {
     *     // ... data to create a PricingInstallment
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PricingInstallment we want to update
     *   }
     * })
     */
    upsert<T extends PricingInstallmentUpsertArgs>(args: SelectSubset<T, PricingInstallmentUpsertArgs<ExtArgs>>): Prisma__PricingInstallmentClient<$Result.GetResult<Prisma.$PricingInstallmentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PricingInstallments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PricingInstallmentCountArgs} args - Arguments to filter PricingInstallments to count.
     * @example
     * // Count the number of PricingInstallments
     * const count = await prisma.pricingInstallment.count({
     *   where: {
     *     // ... the filter for the PricingInstallments we want to count
     *   }
     * })
    **/
    count<T extends PricingInstallmentCountArgs>(
      args?: Subset<T, PricingInstallmentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PricingInstallmentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PricingInstallment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PricingInstallmentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PricingInstallmentAggregateArgs>(args: Subset<T, PricingInstallmentAggregateArgs>): Prisma.PrismaPromise<GetPricingInstallmentAggregateType<T>>

    /**
     * Group by PricingInstallment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PricingInstallmentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PricingInstallmentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PricingInstallmentGroupByArgs['orderBy'] }
        : { orderBy?: PricingInstallmentGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PricingInstallmentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPricingInstallmentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PricingInstallment model
   */
  readonly fields: PricingInstallmentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PricingInstallment.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PricingInstallmentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    template<T extends PricingTemplateDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PricingTemplateDefaultArgs<ExtArgs>>): Prisma__PricingTemplateClient<$Result.GetResult<Prisma.$PricingTemplatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PricingInstallment model
   */
  interface PricingInstallmentFieldRefs {
    readonly id: FieldRef<"PricingInstallment", 'String'>
    readonly templateId: FieldRef<"PricingInstallment", 'String'>
    readonly monthNumber: FieldRef<"PricingInstallment", 'Int'>
    readonly amount: FieldRef<"PricingInstallment", 'Decimal'>
    readonly label: FieldRef<"PricingInstallment", 'String'>
  }
    

  // Custom InputTypes
  /**
   * PricingInstallment findUnique
   */
  export type PricingInstallmentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PricingInstallment
     */
    select?: PricingInstallmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PricingInstallment
     */
    omit?: PricingInstallmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PricingInstallmentInclude<ExtArgs> | null
    /**
     * Filter, which PricingInstallment to fetch.
     */
    where: PricingInstallmentWhereUniqueInput
  }

  /**
   * PricingInstallment findUniqueOrThrow
   */
  export type PricingInstallmentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PricingInstallment
     */
    select?: PricingInstallmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PricingInstallment
     */
    omit?: PricingInstallmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PricingInstallmentInclude<ExtArgs> | null
    /**
     * Filter, which PricingInstallment to fetch.
     */
    where: PricingInstallmentWhereUniqueInput
  }

  /**
   * PricingInstallment findFirst
   */
  export type PricingInstallmentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PricingInstallment
     */
    select?: PricingInstallmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PricingInstallment
     */
    omit?: PricingInstallmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PricingInstallmentInclude<ExtArgs> | null
    /**
     * Filter, which PricingInstallment to fetch.
     */
    where?: PricingInstallmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PricingInstallments to fetch.
     */
    orderBy?: PricingInstallmentOrderByWithRelationInput | PricingInstallmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PricingInstallments.
     */
    cursor?: PricingInstallmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PricingInstallments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PricingInstallments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PricingInstallments.
     */
    distinct?: PricingInstallmentScalarFieldEnum | PricingInstallmentScalarFieldEnum[]
  }

  /**
   * PricingInstallment findFirstOrThrow
   */
  export type PricingInstallmentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PricingInstallment
     */
    select?: PricingInstallmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PricingInstallment
     */
    omit?: PricingInstallmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PricingInstallmentInclude<ExtArgs> | null
    /**
     * Filter, which PricingInstallment to fetch.
     */
    where?: PricingInstallmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PricingInstallments to fetch.
     */
    orderBy?: PricingInstallmentOrderByWithRelationInput | PricingInstallmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PricingInstallments.
     */
    cursor?: PricingInstallmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PricingInstallments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PricingInstallments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PricingInstallments.
     */
    distinct?: PricingInstallmentScalarFieldEnum | PricingInstallmentScalarFieldEnum[]
  }

  /**
   * PricingInstallment findMany
   */
  export type PricingInstallmentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PricingInstallment
     */
    select?: PricingInstallmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PricingInstallment
     */
    omit?: PricingInstallmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PricingInstallmentInclude<ExtArgs> | null
    /**
     * Filter, which PricingInstallments to fetch.
     */
    where?: PricingInstallmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PricingInstallments to fetch.
     */
    orderBy?: PricingInstallmentOrderByWithRelationInput | PricingInstallmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PricingInstallments.
     */
    cursor?: PricingInstallmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PricingInstallments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PricingInstallments.
     */
    skip?: number
    distinct?: PricingInstallmentScalarFieldEnum | PricingInstallmentScalarFieldEnum[]
  }

  /**
   * PricingInstallment create
   */
  export type PricingInstallmentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PricingInstallment
     */
    select?: PricingInstallmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PricingInstallment
     */
    omit?: PricingInstallmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PricingInstallmentInclude<ExtArgs> | null
    /**
     * The data needed to create a PricingInstallment.
     */
    data: XOR<PricingInstallmentCreateInput, PricingInstallmentUncheckedCreateInput>
  }

  /**
   * PricingInstallment createMany
   */
  export type PricingInstallmentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PricingInstallments.
     */
    data: PricingInstallmentCreateManyInput | PricingInstallmentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PricingInstallment createManyAndReturn
   */
  export type PricingInstallmentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PricingInstallment
     */
    select?: PricingInstallmentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PricingInstallment
     */
    omit?: PricingInstallmentOmit<ExtArgs> | null
    /**
     * The data used to create many PricingInstallments.
     */
    data: PricingInstallmentCreateManyInput | PricingInstallmentCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PricingInstallmentIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PricingInstallment update
   */
  export type PricingInstallmentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PricingInstallment
     */
    select?: PricingInstallmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PricingInstallment
     */
    omit?: PricingInstallmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PricingInstallmentInclude<ExtArgs> | null
    /**
     * The data needed to update a PricingInstallment.
     */
    data: XOR<PricingInstallmentUpdateInput, PricingInstallmentUncheckedUpdateInput>
    /**
     * Choose, which PricingInstallment to update.
     */
    where: PricingInstallmentWhereUniqueInput
  }

  /**
   * PricingInstallment updateMany
   */
  export type PricingInstallmentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PricingInstallments.
     */
    data: XOR<PricingInstallmentUpdateManyMutationInput, PricingInstallmentUncheckedUpdateManyInput>
    /**
     * Filter which PricingInstallments to update
     */
    where?: PricingInstallmentWhereInput
    /**
     * Limit how many PricingInstallments to update.
     */
    limit?: number
  }

  /**
   * PricingInstallment updateManyAndReturn
   */
  export type PricingInstallmentUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PricingInstallment
     */
    select?: PricingInstallmentSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PricingInstallment
     */
    omit?: PricingInstallmentOmit<ExtArgs> | null
    /**
     * The data used to update PricingInstallments.
     */
    data: XOR<PricingInstallmentUpdateManyMutationInput, PricingInstallmentUncheckedUpdateManyInput>
    /**
     * Filter which PricingInstallments to update
     */
    where?: PricingInstallmentWhereInput
    /**
     * Limit how many PricingInstallments to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PricingInstallmentIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * PricingInstallment upsert
   */
  export type PricingInstallmentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PricingInstallment
     */
    select?: PricingInstallmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PricingInstallment
     */
    omit?: PricingInstallmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PricingInstallmentInclude<ExtArgs> | null
    /**
     * The filter to search for the PricingInstallment to update in case it exists.
     */
    where: PricingInstallmentWhereUniqueInput
    /**
     * In case the PricingInstallment found by the `where` argument doesn't exist, create a new PricingInstallment with this data.
     */
    create: XOR<PricingInstallmentCreateInput, PricingInstallmentUncheckedCreateInput>
    /**
     * In case the PricingInstallment was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PricingInstallmentUpdateInput, PricingInstallmentUncheckedUpdateInput>
  }

  /**
   * PricingInstallment delete
   */
  export type PricingInstallmentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PricingInstallment
     */
    select?: PricingInstallmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PricingInstallment
     */
    omit?: PricingInstallmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PricingInstallmentInclude<ExtArgs> | null
    /**
     * Filter which PricingInstallment to delete.
     */
    where: PricingInstallmentWhereUniqueInput
  }

  /**
   * PricingInstallment deleteMany
   */
  export type PricingInstallmentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PricingInstallments to delete
     */
    where?: PricingInstallmentWhereInput
    /**
     * Limit how many PricingInstallments to delete.
     */
    limit?: number
  }

  /**
   * PricingInstallment without action
   */
  export type PricingInstallmentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PricingInstallment
     */
    select?: PricingInstallmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PricingInstallment
     */
    omit?: PricingInstallmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PricingInstallmentInclude<ExtArgs> | null
  }


  /**
   * Model GradingScale
   */

  export type AggregateGradingScale = {
    _count: GradingScaleCountAggregateOutputType | null
    _min: GradingScaleMinAggregateOutputType | null
    _max: GradingScaleMaxAggregateOutputType | null
  }

  export type GradingScaleMinAggregateOutputType = {
    id: string | null
    name: string | null
    isDefault: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type GradingScaleMaxAggregateOutputType = {
    id: string | null
    name: string | null
    isDefault: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type GradingScaleCountAggregateOutputType = {
    id: number
    name: number
    isDefault: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type GradingScaleMinAggregateInputType = {
    id?: true
    name?: true
    isDefault?: true
    createdAt?: true
    updatedAt?: true
  }

  export type GradingScaleMaxAggregateInputType = {
    id?: true
    name?: true
    isDefault?: true
    createdAt?: true
    updatedAt?: true
  }

  export type GradingScaleCountAggregateInputType = {
    id?: true
    name?: true
    isDefault?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type GradingScaleAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GradingScale to aggregate.
     */
    where?: GradingScaleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GradingScales to fetch.
     */
    orderBy?: GradingScaleOrderByWithRelationInput | GradingScaleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: GradingScaleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GradingScales from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GradingScales.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned GradingScales
    **/
    _count?: true | GradingScaleCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: GradingScaleMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: GradingScaleMaxAggregateInputType
  }

  export type GetGradingScaleAggregateType<T extends GradingScaleAggregateArgs> = {
        [P in keyof T & keyof AggregateGradingScale]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateGradingScale[P]>
      : GetScalarType<T[P], AggregateGradingScale[P]>
  }




  export type GradingScaleGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GradingScaleWhereInput
    orderBy?: GradingScaleOrderByWithAggregationInput | GradingScaleOrderByWithAggregationInput[]
    by: GradingScaleScalarFieldEnum[] | GradingScaleScalarFieldEnum
    having?: GradingScaleScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: GradingScaleCountAggregateInputType | true
    _min?: GradingScaleMinAggregateInputType
    _max?: GradingScaleMaxAggregateInputType
  }

  export type GradingScaleGroupByOutputType = {
    id: string
    name: string
    isDefault: boolean
    createdAt: Date
    updatedAt: Date
    _count: GradingScaleCountAggregateOutputType | null
    _min: GradingScaleMinAggregateOutputType | null
    _max: GradingScaleMaxAggregateOutputType | null
  }

  type GetGradingScaleGroupByPayload<T extends GradingScaleGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<GradingScaleGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof GradingScaleGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], GradingScaleGroupByOutputType[P]>
            : GetScalarType<T[P], GradingScaleGroupByOutputType[P]>
        }
      >
    >


  export type GradingScaleSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    isDefault?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    rules?: boolean | GradingScale$rulesArgs<ExtArgs>
    _count?: boolean | GradingScaleCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["gradingScale"]>

  export type GradingScaleSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    isDefault?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["gradingScale"]>

  export type GradingScaleSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    isDefault?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["gradingScale"]>

  export type GradingScaleSelectScalar = {
    id?: boolean
    name?: boolean
    isDefault?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type GradingScaleOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "isDefault" | "createdAt" | "updatedAt", ExtArgs["result"]["gradingScale"]>
  export type GradingScaleInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    rules?: boolean | GradingScale$rulesArgs<ExtArgs>
    _count?: boolean | GradingScaleCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type GradingScaleIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type GradingScaleIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $GradingScalePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "GradingScale"
    objects: {
      rules: Prisma.$GradingRulePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      isDefault: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["gradingScale"]>
    composites: {}
  }

  type GradingScaleGetPayload<S extends boolean | null | undefined | GradingScaleDefaultArgs> = $Result.GetResult<Prisma.$GradingScalePayload, S>

  type GradingScaleCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<GradingScaleFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: GradingScaleCountAggregateInputType | true
    }

  export interface GradingScaleDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['GradingScale'], meta: { name: 'GradingScale' } }
    /**
     * Find zero or one GradingScale that matches the filter.
     * @param {GradingScaleFindUniqueArgs} args - Arguments to find a GradingScale
     * @example
     * // Get one GradingScale
     * const gradingScale = await prisma.gradingScale.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends GradingScaleFindUniqueArgs>(args: SelectSubset<T, GradingScaleFindUniqueArgs<ExtArgs>>): Prisma__GradingScaleClient<$Result.GetResult<Prisma.$GradingScalePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one GradingScale that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {GradingScaleFindUniqueOrThrowArgs} args - Arguments to find a GradingScale
     * @example
     * // Get one GradingScale
     * const gradingScale = await prisma.gradingScale.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends GradingScaleFindUniqueOrThrowArgs>(args: SelectSubset<T, GradingScaleFindUniqueOrThrowArgs<ExtArgs>>): Prisma__GradingScaleClient<$Result.GetResult<Prisma.$GradingScalePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first GradingScale that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GradingScaleFindFirstArgs} args - Arguments to find a GradingScale
     * @example
     * // Get one GradingScale
     * const gradingScale = await prisma.gradingScale.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends GradingScaleFindFirstArgs>(args?: SelectSubset<T, GradingScaleFindFirstArgs<ExtArgs>>): Prisma__GradingScaleClient<$Result.GetResult<Prisma.$GradingScalePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first GradingScale that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GradingScaleFindFirstOrThrowArgs} args - Arguments to find a GradingScale
     * @example
     * // Get one GradingScale
     * const gradingScale = await prisma.gradingScale.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends GradingScaleFindFirstOrThrowArgs>(args?: SelectSubset<T, GradingScaleFindFirstOrThrowArgs<ExtArgs>>): Prisma__GradingScaleClient<$Result.GetResult<Prisma.$GradingScalePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more GradingScales that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GradingScaleFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all GradingScales
     * const gradingScales = await prisma.gradingScale.findMany()
     * 
     * // Get first 10 GradingScales
     * const gradingScales = await prisma.gradingScale.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const gradingScaleWithIdOnly = await prisma.gradingScale.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends GradingScaleFindManyArgs>(args?: SelectSubset<T, GradingScaleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GradingScalePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a GradingScale.
     * @param {GradingScaleCreateArgs} args - Arguments to create a GradingScale.
     * @example
     * // Create one GradingScale
     * const GradingScale = await prisma.gradingScale.create({
     *   data: {
     *     // ... data to create a GradingScale
     *   }
     * })
     * 
     */
    create<T extends GradingScaleCreateArgs>(args: SelectSubset<T, GradingScaleCreateArgs<ExtArgs>>): Prisma__GradingScaleClient<$Result.GetResult<Prisma.$GradingScalePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many GradingScales.
     * @param {GradingScaleCreateManyArgs} args - Arguments to create many GradingScales.
     * @example
     * // Create many GradingScales
     * const gradingScale = await prisma.gradingScale.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends GradingScaleCreateManyArgs>(args?: SelectSubset<T, GradingScaleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many GradingScales and returns the data saved in the database.
     * @param {GradingScaleCreateManyAndReturnArgs} args - Arguments to create many GradingScales.
     * @example
     * // Create many GradingScales
     * const gradingScale = await prisma.gradingScale.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many GradingScales and only return the `id`
     * const gradingScaleWithIdOnly = await prisma.gradingScale.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends GradingScaleCreateManyAndReturnArgs>(args?: SelectSubset<T, GradingScaleCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GradingScalePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a GradingScale.
     * @param {GradingScaleDeleteArgs} args - Arguments to delete one GradingScale.
     * @example
     * // Delete one GradingScale
     * const GradingScale = await prisma.gradingScale.delete({
     *   where: {
     *     // ... filter to delete one GradingScale
     *   }
     * })
     * 
     */
    delete<T extends GradingScaleDeleteArgs>(args: SelectSubset<T, GradingScaleDeleteArgs<ExtArgs>>): Prisma__GradingScaleClient<$Result.GetResult<Prisma.$GradingScalePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one GradingScale.
     * @param {GradingScaleUpdateArgs} args - Arguments to update one GradingScale.
     * @example
     * // Update one GradingScale
     * const gradingScale = await prisma.gradingScale.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends GradingScaleUpdateArgs>(args: SelectSubset<T, GradingScaleUpdateArgs<ExtArgs>>): Prisma__GradingScaleClient<$Result.GetResult<Prisma.$GradingScalePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more GradingScales.
     * @param {GradingScaleDeleteManyArgs} args - Arguments to filter GradingScales to delete.
     * @example
     * // Delete a few GradingScales
     * const { count } = await prisma.gradingScale.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends GradingScaleDeleteManyArgs>(args?: SelectSubset<T, GradingScaleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more GradingScales.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GradingScaleUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many GradingScales
     * const gradingScale = await prisma.gradingScale.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends GradingScaleUpdateManyArgs>(args: SelectSubset<T, GradingScaleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more GradingScales and returns the data updated in the database.
     * @param {GradingScaleUpdateManyAndReturnArgs} args - Arguments to update many GradingScales.
     * @example
     * // Update many GradingScales
     * const gradingScale = await prisma.gradingScale.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more GradingScales and only return the `id`
     * const gradingScaleWithIdOnly = await prisma.gradingScale.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends GradingScaleUpdateManyAndReturnArgs>(args: SelectSubset<T, GradingScaleUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GradingScalePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one GradingScale.
     * @param {GradingScaleUpsertArgs} args - Arguments to update or create a GradingScale.
     * @example
     * // Update or create a GradingScale
     * const gradingScale = await prisma.gradingScale.upsert({
     *   create: {
     *     // ... data to create a GradingScale
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the GradingScale we want to update
     *   }
     * })
     */
    upsert<T extends GradingScaleUpsertArgs>(args: SelectSubset<T, GradingScaleUpsertArgs<ExtArgs>>): Prisma__GradingScaleClient<$Result.GetResult<Prisma.$GradingScalePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of GradingScales.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GradingScaleCountArgs} args - Arguments to filter GradingScales to count.
     * @example
     * // Count the number of GradingScales
     * const count = await prisma.gradingScale.count({
     *   where: {
     *     // ... the filter for the GradingScales we want to count
     *   }
     * })
    **/
    count<T extends GradingScaleCountArgs>(
      args?: Subset<T, GradingScaleCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], GradingScaleCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a GradingScale.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GradingScaleAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends GradingScaleAggregateArgs>(args: Subset<T, GradingScaleAggregateArgs>): Prisma.PrismaPromise<GetGradingScaleAggregateType<T>>

    /**
     * Group by GradingScale.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GradingScaleGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends GradingScaleGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: GradingScaleGroupByArgs['orderBy'] }
        : { orderBy?: GradingScaleGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, GradingScaleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGradingScaleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the GradingScale model
   */
  readonly fields: GradingScaleFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for GradingScale.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__GradingScaleClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    rules<T extends GradingScale$rulesArgs<ExtArgs> = {}>(args?: Subset<T, GradingScale$rulesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GradingRulePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the GradingScale model
   */
  interface GradingScaleFieldRefs {
    readonly id: FieldRef<"GradingScale", 'String'>
    readonly name: FieldRef<"GradingScale", 'String'>
    readonly isDefault: FieldRef<"GradingScale", 'Boolean'>
    readonly createdAt: FieldRef<"GradingScale", 'DateTime'>
    readonly updatedAt: FieldRef<"GradingScale", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * GradingScale findUnique
   */
  export type GradingScaleFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingScale
     */
    select?: GradingScaleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradingScale
     */
    omit?: GradingScaleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradingScaleInclude<ExtArgs> | null
    /**
     * Filter, which GradingScale to fetch.
     */
    where: GradingScaleWhereUniqueInput
  }

  /**
   * GradingScale findUniqueOrThrow
   */
  export type GradingScaleFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingScale
     */
    select?: GradingScaleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradingScale
     */
    omit?: GradingScaleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradingScaleInclude<ExtArgs> | null
    /**
     * Filter, which GradingScale to fetch.
     */
    where: GradingScaleWhereUniqueInput
  }

  /**
   * GradingScale findFirst
   */
  export type GradingScaleFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingScale
     */
    select?: GradingScaleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradingScale
     */
    omit?: GradingScaleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradingScaleInclude<ExtArgs> | null
    /**
     * Filter, which GradingScale to fetch.
     */
    where?: GradingScaleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GradingScales to fetch.
     */
    orderBy?: GradingScaleOrderByWithRelationInput | GradingScaleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GradingScales.
     */
    cursor?: GradingScaleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GradingScales from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GradingScales.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GradingScales.
     */
    distinct?: GradingScaleScalarFieldEnum | GradingScaleScalarFieldEnum[]
  }

  /**
   * GradingScale findFirstOrThrow
   */
  export type GradingScaleFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingScale
     */
    select?: GradingScaleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradingScale
     */
    omit?: GradingScaleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradingScaleInclude<ExtArgs> | null
    /**
     * Filter, which GradingScale to fetch.
     */
    where?: GradingScaleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GradingScales to fetch.
     */
    orderBy?: GradingScaleOrderByWithRelationInput | GradingScaleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GradingScales.
     */
    cursor?: GradingScaleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GradingScales from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GradingScales.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GradingScales.
     */
    distinct?: GradingScaleScalarFieldEnum | GradingScaleScalarFieldEnum[]
  }

  /**
   * GradingScale findMany
   */
  export type GradingScaleFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingScale
     */
    select?: GradingScaleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradingScale
     */
    omit?: GradingScaleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradingScaleInclude<ExtArgs> | null
    /**
     * Filter, which GradingScales to fetch.
     */
    where?: GradingScaleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GradingScales to fetch.
     */
    orderBy?: GradingScaleOrderByWithRelationInput | GradingScaleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing GradingScales.
     */
    cursor?: GradingScaleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GradingScales from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GradingScales.
     */
    skip?: number
    distinct?: GradingScaleScalarFieldEnum | GradingScaleScalarFieldEnum[]
  }

  /**
   * GradingScale create
   */
  export type GradingScaleCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingScale
     */
    select?: GradingScaleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradingScale
     */
    omit?: GradingScaleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradingScaleInclude<ExtArgs> | null
    /**
     * The data needed to create a GradingScale.
     */
    data: XOR<GradingScaleCreateInput, GradingScaleUncheckedCreateInput>
  }

  /**
   * GradingScale createMany
   */
  export type GradingScaleCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many GradingScales.
     */
    data: GradingScaleCreateManyInput | GradingScaleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * GradingScale createManyAndReturn
   */
  export type GradingScaleCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingScale
     */
    select?: GradingScaleSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the GradingScale
     */
    omit?: GradingScaleOmit<ExtArgs> | null
    /**
     * The data used to create many GradingScales.
     */
    data: GradingScaleCreateManyInput | GradingScaleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * GradingScale update
   */
  export type GradingScaleUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingScale
     */
    select?: GradingScaleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradingScale
     */
    omit?: GradingScaleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradingScaleInclude<ExtArgs> | null
    /**
     * The data needed to update a GradingScale.
     */
    data: XOR<GradingScaleUpdateInput, GradingScaleUncheckedUpdateInput>
    /**
     * Choose, which GradingScale to update.
     */
    where: GradingScaleWhereUniqueInput
  }

  /**
   * GradingScale updateMany
   */
  export type GradingScaleUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update GradingScales.
     */
    data: XOR<GradingScaleUpdateManyMutationInput, GradingScaleUncheckedUpdateManyInput>
    /**
     * Filter which GradingScales to update
     */
    where?: GradingScaleWhereInput
    /**
     * Limit how many GradingScales to update.
     */
    limit?: number
  }

  /**
   * GradingScale updateManyAndReturn
   */
  export type GradingScaleUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingScale
     */
    select?: GradingScaleSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the GradingScale
     */
    omit?: GradingScaleOmit<ExtArgs> | null
    /**
     * The data used to update GradingScales.
     */
    data: XOR<GradingScaleUpdateManyMutationInput, GradingScaleUncheckedUpdateManyInput>
    /**
     * Filter which GradingScales to update
     */
    where?: GradingScaleWhereInput
    /**
     * Limit how many GradingScales to update.
     */
    limit?: number
  }

  /**
   * GradingScale upsert
   */
  export type GradingScaleUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingScale
     */
    select?: GradingScaleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradingScale
     */
    omit?: GradingScaleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradingScaleInclude<ExtArgs> | null
    /**
     * The filter to search for the GradingScale to update in case it exists.
     */
    where: GradingScaleWhereUniqueInput
    /**
     * In case the GradingScale found by the `where` argument doesn't exist, create a new GradingScale with this data.
     */
    create: XOR<GradingScaleCreateInput, GradingScaleUncheckedCreateInput>
    /**
     * In case the GradingScale was found with the provided `where` argument, update it with this data.
     */
    update: XOR<GradingScaleUpdateInput, GradingScaleUncheckedUpdateInput>
  }

  /**
   * GradingScale delete
   */
  export type GradingScaleDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingScale
     */
    select?: GradingScaleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradingScale
     */
    omit?: GradingScaleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradingScaleInclude<ExtArgs> | null
    /**
     * Filter which GradingScale to delete.
     */
    where: GradingScaleWhereUniqueInput
  }

  /**
   * GradingScale deleteMany
   */
  export type GradingScaleDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GradingScales to delete
     */
    where?: GradingScaleWhereInput
    /**
     * Limit how many GradingScales to delete.
     */
    limit?: number
  }

  /**
   * GradingScale.rules
   */
  export type GradingScale$rulesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingRule
     */
    select?: GradingRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradingRule
     */
    omit?: GradingRuleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradingRuleInclude<ExtArgs> | null
    where?: GradingRuleWhereInput
    orderBy?: GradingRuleOrderByWithRelationInput | GradingRuleOrderByWithRelationInput[]
    cursor?: GradingRuleWhereUniqueInput
    take?: number
    skip?: number
    distinct?: GradingRuleScalarFieldEnum | GradingRuleScalarFieldEnum[]
  }

  /**
   * GradingScale without action
   */
  export type GradingScaleDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingScale
     */
    select?: GradingScaleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradingScale
     */
    omit?: GradingScaleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradingScaleInclude<ExtArgs> | null
  }


  /**
   * Model GradingRule
   */

  export type AggregateGradingRule = {
    _count: GradingRuleCountAggregateOutputType | null
    _avg: GradingRuleAvgAggregateOutputType | null
    _sum: GradingRuleSumAggregateOutputType | null
    _min: GradingRuleMinAggregateOutputType | null
    _max: GradingRuleMaxAggregateOutputType | null
  }

  export type GradingRuleAvgAggregateOutputType = {
    minMark: number | null
    maxMark: number | null
    sortOrder: number | null
  }

  export type GradingRuleSumAggregateOutputType = {
    minMark: number | null
    maxMark: number | null
    sortOrder: number | null
  }

  export type GradingRuleMinAggregateOutputType = {
    id: string | null
    scaleId: string | null
    grade: string | null
    minMark: number | null
    maxMark: number | null
    isPass: boolean | null
    sortOrder: number | null
  }

  export type GradingRuleMaxAggregateOutputType = {
    id: string | null
    scaleId: string | null
    grade: string | null
    minMark: number | null
    maxMark: number | null
    isPass: boolean | null
    sortOrder: number | null
  }

  export type GradingRuleCountAggregateOutputType = {
    id: number
    scaleId: number
    grade: number
    minMark: number
    maxMark: number
    isPass: number
    sortOrder: number
    _all: number
  }


  export type GradingRuleAvgAggregateInputType = {
    minMark?: true
    maxMark?: true
    sortOrder?: true
  }

  export type GradingRuleSumAggregateInputType = {
    minMark?: true
    maxMark?: true
    sortOrder?: true
  }

  export type GradingRuleMinAggregateInputType = {
    id?: true
    scaleId?: true
    grade?: true
    minMark?: true
    maxMark?: true
    isPass?: true
    sortOrder?: true
  }

  export type GradingRuleMaxAggregateInputType = {
    id?: true
    scaleId?: true
    grade?: true
    minMark?: true
    maxMark?: true
    isPass?: true
    sortOrder?: true
  }

  export type GradingRuleCountAggregateInputType = {
    id?: true
    scaleId?: true
    grade?: true
    minMark?: true
    maxMark?: true
    isPass?: true
    sortOrder?: true
    _all?: true
  }

  export type GradingRuleAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GradingRule to aggregate.
     */
    where?: GradingRuleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GradingRules to fetch.
     */
    orderBy?: GradingRuleOrderByWithRelationInput | GradingRuleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: GradingRuleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GradingRules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GradingRules.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned GradingRules
    **/
    _count?: true | GradingRuleCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: GradingRuleAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: GradingRuleSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: GradingRuleMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: GradingRuleMaxAggregateInputType
  }

  export type GetGradingRuleAggregateType<T extends GradingRuleAggregateArgs> = {
        [P in keyof T & keyof AggregateGradingRule]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateGradingRule[P]>
      : GetScalarType<T[P], AggregateGradingRule[P]>
  }




  export type GradingRuleGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GradingRuleWhereInput
    orderBy?: GradingRuleOrderByWithAggregationInput | GradingRuleOrderByWithAggregationInput[]
    by: GradingRuleScalarFieldEnum[] | GradingRuleScalarFieldEnum
    having?: GradingRuleScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: GradingRuleCountAggregateInputType | true
    _avg?: GradingRuleAvgAggregateInputType
    _sum?: GradingRuleSumAggregateInputType
    _min?: GradingRuleMinAggregateInputType
    _max?: GradingRuleMaxAggregateInputType
  }

  export type GradingRuleGroupByOutputType = {
    id: string
    scaleId: string
    grade: string
    minMark: number
    maxMark: number
    isPass: boolean
    sortOrder: number
    _count: GradingRuleCountAggregateOutputType | null
    _avg: GradingRuleAvgAggregateOutputType | null
    _sum: GradingRuleSumAggregateOutputType | null
    _min: GradingRuleMinAggregateOutputType | null
    _max: GradingRuleMaxAggregateOutputType | null
  }

  type GetGradingRuleGroupByPayload<T extends GradingRuleGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<GradingRuleGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof GradingRuleGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], GradingRuleGroupByOutputType[P]>
            : GetScalarType<T[P], GradingRuleGroupByOutputType[P]>
        }
      >
    >


  export type GradingRuleSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    scaleId?: boolean
    grade?: boolean
    minMark?: boolean
    maxMark?: boolean
    isPass?: boolean
    sortOrder?: boolean
    scale?: boolean | GradingScaleDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["gradingRule"]>

  export type GradingRuleSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    scaleId?: boolean
    grade?: boolean
    minMark?: boolean
    maxMark?: boolean
    isPass?: boolean
    sortOrder?: boolean
    scale?: boolean | GradingScaleDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["gradingRule"]>

  export type GradingRuleSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    scaleId?: boolean
    grade?: boolean
    minMark?: boolean
    maxMark?: boolean
    isPass?: boolean
    sortOrder?: boolean
    scale?: boolean | GradingScaleDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["gradingRule"]>

  export type GradingRuleSelectScalar = {
    id?: boolean
    scaleId?: boolean
    grade?: boolean
    minMark?: boolean
    maxMark?: boolean
    isPass?: boolean
    sortOrder?: boolean
  }

  export type GradingRuleOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "scaleId" | "grade" | "minMark" | "maxMark" | "isPass" | "sortOrder", ExtArgs["result"]["gradingRule"]>
  export type GradingRuleInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    scale?: boolean | GradingScaleDefaultArgs<ExtArgs>
  }
  export type GradingRuleIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    scale?: boolean | GradingScaleDefaultArgs<ExtArgs>
  }
  export type GradingRuleIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    scale?: boolean | GradingScaleDefaultArgs<ExtArgs>
  }

  export type $GradingRulePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "GradingRule"
    objects: {
      scale: Prisma.$GradingScalePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      scaleId: string
      grade: string
      minMark: number
      maxMark: number
      isPass: boolean
      sortOrder: number
    }, ExtArgs["result"]["gradingRule"]>
    composites: {}
  }

  type GradingRuleGetPayload<S extends boolean | null | undefined | GradingRuleDefaultArgs> = $Result.GetResult<Prisma.$GradingRulePayload, S>

  type GradingRuleCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<GradingRuleFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: GradingRuleCountAggregateInputType | true
    }

  export interface GradingRuleDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['GradingRule'], meta: { name: 'GradingRule' } }
    /**
     * Find zero or one GradingRule that matches the filter.
     * @param {GradingRuleFindUniqueArgs} args - Arguments to find a GradingRule
     * @example
     * // Get one GradingRule
     * const gradingRule = await prisma.gradingRule.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends GradingRuleFindUniqueArgs>(args: SelectSubset<T, GradingRuleFindUniqueArgs<ExtArgs>>): Prisma__GradingRuleClient<$Result.GetResult<Prisma.$GradingRulePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one GradingRule that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {GradingRuleFindUniqueOrThrowArgs} args - Arguments to find a GradingRule
     * @example
     * // Get one GradingRule
     * const gradingRule = await prisma.gradingRule.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends GradingRuleFindUniqueOrThrowArgs>(args: SelectSubset<T, GradingRuleFindUniqueOrThrowArgs<ExtArgs>>): Prisma__GradingRuleClient<$Result.GetResult<Prisma.$GradingRulePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first GradingRule that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GradingRuleFindFirstArgs} args - Arguments to find a GradingRule
     * @example
     * // Get one GradingRule
     * const gradingRule = await prisma.gradingRule.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends GradingRuleFindFirstArgs>(args?: SelectSubset<T, GradingRuleFindFirstArgs<ExtArgs>>): Prisma__GradingRuleClient<$Result.GetResult<Prisma.$GradingRulePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first GradingRule that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GradingRuleFindFirstOrThrowArgs} args - Arguments to find a GradingRule
     * @example
     * // Get one GradingRule
     * const gradingRule = await prisma.gradingRule.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends GradingRuleFindFirstOrThrowArgs>(args?: SelectSubset<T, GradingRuleFindFirstOrThrowArgs<ExtArgs>>): Prisma__GradingRuleClient<$Result.GetResult<Prisma.$GradingRulePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more GradingRules that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GradingRuleFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all GradingRules
     * const gradingRules = await prisma.gradingRule.findMany()
     * 
     * // Get first 10 GradingRules
     * const gradingRules = await prisma.gradingRule.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const gradingRuleWithIdOnly = await prisma.gradingRule.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends GradingRuleFindManyArgs>(args?: SelectSubset<T, GradingRuleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GradingRulePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a GradingRule.
     * @param {GradingRuleCreateArgs} args - Arguments to create a GradingRule.
     * @example
     * // Create one GradingRule
     * const GradingRule = await prisma.gradingRule.create({
     *   data: {
     *     // ... data to create a GradingRule
     *   }
     * })
     * 
     */
    create<T extends GradingRuleCreateArgs>(args: SelectSubset<T, GradingRuleCreateArgs<ExtArgs>>): Prisma__GradingRuleClient<$Result.GetResult<Prisma.$GradingRulePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many GradingRules.
     * @param {GradingRuleCreateManyArgs} args - Arguments to create many GradingRules.
     * @example
     * // Create many GradingRules
     * const gradingRule = await prisma.gradingRule.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends GradingRuleCreateManyArgs>(args?: SelectSubset<T, GradingRuleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many GradingRules and returns the data saved in the database.
     * @param {GradingRuleCreateManyAndReturnArgs} args - Arguments to create many GradingRules.
     * @example
     * // Create many GradingRules
     * const gradingRule = await prisma.gradingRule.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many GradingRules and only return the `id`
     * const gradingRuleWithIdOnly = await prisma.gradingRule.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends GradingRuleCreateManyAndReturnArgs>(args?: SelectSubset<T, GradingRuleCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GradingRulePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a GradingRule.
     * @param {GradingRuleDeleteArgs} args - Arguments to delete one GradingRule.
     * @example
     * // Delete one GradingRule
     * const GradingRule = await prisma.gradingRule.delete({
     *   where: {
     *     // ... filter to delete one GradingRule
     *   }
     * })
     * 
     */
    delete<T extends GradingRuleDeleteArgs>(args: SelectSubset<T, GradingRuleDeleteArgs<ExtArgs>>): Prisma__GradingRuleClient<$Result.GetResult<Prisma.$GradingRulePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one GradingRule.
     * @param {GradingRuleUpdateArgs} args - Arguments to update one GradingRule.
     * @example
     * // Update one GradingRule
     * const gradingRule = await prisma.gradingRule.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends GradingRuleUpdateArgs>(args: SelectSubset<T, GradingRuleUpdateArgs<ExtArgs>>): Prisma__GradingRuleClient<$Result.GetResult<Prisma.$GradingRulePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more GradingRules.
     * @param {GradingRuleDeleteManyArgs} args - Arguments to filter GradingRules to delete.
     * @example
     * // Delete a few GradingRules
     * const { count } = await prisma.gradingRule.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends GradingRuleDeleteManyArgs>(args?: SelectSubset<T, GradingRuleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more GradingRules.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GradingRuleUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many GradingRules
     * const gradingRule = await prisma.gradingRule.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends GradingRuleUpdateManyArgs>(args: SelectSubset<T, GradingRuleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more GradingRules and returns the data updated in the database.
     * @param {GradingRuleUpdateManyAndReturnArgs} args - Arguments to update many GradingRules.
     * @example
     * // Update many GradingRules
     * const gradingRule = await prisma.gradingRule.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more GradingRules and only return the `id`
     * const gradingRuleWithIdOnly = await prisma.gradingRule.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends GradingRuleUpdateManyAndReturnArgs>(args: SelectSubset<T, GradingRuleUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GradingRulePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one GradingRule.
     * @param {GradingRuleUpsertArgs} args - Arguments to update or create a GradingRule.
     * @example
     * // Update or create a GradingRule
     * const gradingRule = await prisma.gradingRule.upsert({
     *   create: {
     *     // ... data to create a GradingRule
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the GradingRule we want to update
     *   }
     * })
     */
    upsert<T extends GradingRuleUpsertArgs>(args: SelectSubset<T, GradingRuleUpsertArgs<ExtArgs>>): Prisma__GradingRuleClient<$Result.GetResult<Prisma.$GradingRulePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of GradingRules.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GradingRuleCountArgs} args - Arguments to filter GradingRules to count.
     * @example
     * // Count the number of GradingRules
     * const count = await prisma.gradingRule.count({
     *   where: {
     *     // ... the filter for the GradingRules we want to count
     *   }
     * })
    **/
    count<T extends GradingRuleCountArgs>(
      args?: Subset<T, GradingRuleCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], GradingRuleCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a GradingRule.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GradingRuleAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends GradingRuleAggregateArgs>(args: Subset<T, GradingRuleAggregateArgs>): Prisma.PrismaPromise<GetGradingRuleAggregateType<T>>

    /**
     * Group by GradingRule.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GradingRuleGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends GradingRuleGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: GradingRuleGroupByArgs['orderBy'] }
        : { orderBy?: GradingRuleGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, GradingRuleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGradingRuleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the GradingRule model
   */
  readonly fields: GradingRuleFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for GradingRule.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__GradingRuleClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    scale<T extends GradingScaleDefaultArgs<ExtArgs> = {}>(args?: Subset<T, GradingScaleDefaultArgs<ExtArgs>>): Prisma__GradingScaleClient<$Result.GetResult<Prisma.$GradingScalePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the GradingRule model
   */
  interface GradingRuleFieldRefs {
    readonly id: FieldRef<"GradingRule", 'String'>
    readonly scaleId: FieldRef<"GradingRule", 'String'>
    readonly grade: FieldRef<"GradingRule", 'String'>
    readonly minMark: FieldRef<"GradingRule", 'Int'>
    readonly maxMark: FieldRef<"GradingRule", 'Int'>
    readonly isPass: FieldRef<"GradingRule", 'Boolean'>
    readonly sortOrder: FieldRef<"GradingRule", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * GradingRule findUnique
   */
  export type GradingRuleFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingRule
     */
    select?: GradingRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradingRule
     */
    omit?: GradingRuleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradingRuleInclude<ExtArgs> | null
    /**
     * Filter, which GradingRule to fetch.
     */
    where: GradingRuleWhereUniqueInput
  }

  /**
   * GradingRule findUniqueOrThrow
   */
  export type GradingRuleFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingRule
     */
    select?: GradingRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradingRule
     */
    omit?: GradingRuleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradingRuleInclude<ExtArgs> | null
    /**
     * Filter, which GradingRule to fetch.
     */
    where: GradingRuleWhereUniqueInput
  }

  /**
   * GradingRule findFirst
   */
  export type GradingRuleFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingRule
     */
    select?: GradingRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradingRule
     */
    omit?: GradingRuleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradingRuleInclude<ExtArgs> | null
    /**
     * Filter, which GradingRule to fetch.
     */
    where?: GradingRuleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GradingRules to fetch.
     */
    orderBy?: GradingRuleOrderByWithRelationInput | GradingRuleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GradingRules.
     */
    cursor?: GradingRuleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GradingRules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GradingRules.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GradingRules.
     */
    distinct?: GradingRuleScalarFieldEnum | GradingRuleScalarFieldEnum[]
  }

  /**
   * GradingRule findFirstOrThrow
   */
  export type GradingRuleFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingRule
     */
    select?: GradingRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradingRule
     */
    omit?: GradingRuleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradingRuleInclude<ExtArgs> | null
    /**
     * Filter, which GradingRule to fetch.
     */
    where?: GradingRuleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GradingRules to fetch.
     */
    orderBy?: GradingRuleOrderByWithRelationInput | GradingRuleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GradingRules.
     */
    cursor?: GradingRuleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GradingRules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GradingRules.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GradingRules.
     */
    distinct?: GradingRuleScalarFieldEnum | GradingRuleScalarFieldEnum[]
  }

  /**
   * GradingRule findMany
   */
  export type GradingRuleFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingRule
     */
    select?: GradingRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradingRule
     */
    omit?: GradingRuleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradingRuleInclude<ExtArgs> | null
    /**
     * Filter, which GradingRules to fetch.
     */
    where?: GradingRuleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GradingRules to fetch.
     */
    orderBy?: GradingRuleOrderByWithRelationInput | GradingRuleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing GradingRules.
     */
    cursor?: GradingRuleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GradingRules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GradingRules.
     */
    skip?: number
    distinct?: GradingRuleScalarFieldEnum | GradingRuleScalarFieldEnum[]
  }

  /**
   * GradingRule create
   */
  export type GradingRuleCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingRule
     */
    select?: GradingRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradingRule
     */
    omit?: GradingRuleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradingRuleInclude<ExtArgs> | null
    /**
     * The data needed to create a GradingRule.
     */
    data: XOR<GradingRuleCreateInput, GradingRuleUncheckedCreateInput>
  }

  /**
   * GradingRule createMany
   */
  export type GradingRuleCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many GradingRules.
     */
    data: GradingRuleCreateManyInput | GradingRuleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * GradingRule createManyAndReturn
   */
  export type GradingRuleCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingRule
     */
    select?: GradingRuleSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the GradingRule
     */
    omit?: GradingRuleOmit<ExtArgs> | null
    /**
     * The data used to create many GradingRules.
     */
    data: GradingRuleCreateManyInput | GradingRuleCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradingRuleIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * GradingRule update
   */
  export type GradingRuleUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingRule
     */
    select?: GradingRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradingRule
     */
    omit?: GradingRuleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradingRuleInclude<ExtArgs> | null
    /**
     * The data needed to update a GradingRule.
     */
    data: XOR<GradingRuleUpdateInput, GradingRuleUncheckedUpdateInput>
    /**
     * Choose, which GradingRule to update.
     */
    where: GradingRuleWhereUniqueInput
  }

  /**
   * GradingRule updateMany
   */
  export type GradingRuleUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update GradingRules.
     */
    data: XOR<GradingRuleUpdateManyMutationInput, GradingRuleUncheckedUpdateManyInput>
    /**
     * Filter which GradingRules to update
     */
    where?: GradingRuleWhereInput
    /**
     * Limit how many GradingRules to update.
     */
    limit?: number
  }

  /**
   * GradingRule updateManyAndReturn
   */
  export type GradingRuleUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingRule
     */
    select?: GradingRuleSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the GradingRule
     */
    omit?: GradingRuleOmit<ExtArgs> | null
    /**
     * The data used to update GradingRules.
     */
    data: XOR<GradingRuleUpdateManyMutationInput, GradingRuleUncheckedUpdateManyInput>
    /**
     * Filter which GradingRules to update
     */
    where?: GradingRuleWhereInput
    /**
     * Limit how many GradingRules to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradingRuleIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * GradingRule upsert
   */
  export type GradingRuleUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingRule
     */
    select?: GradingRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradingRule
     */
    omit?: GradingRuleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradingRuleInclude<ExtArgs> | null
    /**
     * The filter to search for the GradingRule to update in case it exists.
     */
    where: GradingRuleWhereUniqueInput
    /**
     * In case the GradingRule found by the `where` argument doesn't exist, create a new GradingRule with this data.
     */
    create: XOR<GradingRuleCreateInput, GradingRuleUncheckedCreateInput>
    /**
     * In case the GradingRule was found with the provided `where` argument, update it with this data.
     */
    update: XOR<GradingRuleUpdateInput, GradingRuleUncheckedUpdateInput>
  }

  /**
   * GradingRule delete
   */
  export type GradingRuleDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingRule
     */
    select?: GradingRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradingRule
     */
    omit?: GradingRuleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradingRuleInclude<ExtArgs> | null
    /**
     * Filter which GradingRule to delete.
     */
    where: GradingRuleWhereUniqueInput
  }

  /**
   * GradingRule deleteMany
   */
  export type GradingRuleDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GradingRules to delete
     */
    where?: GradingRuleWhereInput
    /**
     * Limit how many GradingRules to delete.
     */
    limit?: number
  }

  /**
   * GradingRule without action
   */
  export type GradingRuleDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingRule
     */
    select?: GradingRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradingRule
     */
    omit?: GradingRuleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradingRuleInclude<ExtArgs> | null
  }


  /**
   * Model CredentialLookup
   */

  export type AggregateCredentialLookup = {
    _count: CredentialLookupCountAggregateOutputType | null
    _min: CredentialLookupMinAggregateOutputType | null
    _max: CredentialLookupMaxAggregateOutputType | null
  }

  export type CredentialLookupMinAggregateOutputType = {
    id: string | null
    lookupType: $Enums.LookupType | null
    code: string | null
    tenantSchema: string | null
    instituteId: string | null
    studentId: string | null
    enrollmentId: string | null
    isRevoked: boolean | null
    createdAt: Date | null
  }

  export type CredentialLookupMaxAggregateOutputType = {
    id: string | null
    lookupType: $Enums.LookupType | null
    code: string | null
    tenantSchema: string | null
    instituteId: string | null
    studentId: string | null
    enrollmentId: string | null
    isRevoked: boolean | null
    createdAt: Date | null
  }

  export type CredentialLookupCountAggregateOutputType = {
    id: number
    lookupType: number
    code: number
    tenantSchema: number
    instituteId: number
    studentId: number
    enrollmentId: number
    isRevoked: number
    createdAt: number
    _all: number
  }


  export type CredentialLookupMinAggregateInputType = {
    id?: true
    lookupType?: true
    code?: true
    tenantSchema?: true
    instituteId?: true
    studentId?: true
    enrollmentId?: true
    isRevoked?: true
    createdAt?: true
  }

  export type CredentialLookupMaxAggregateInputType = {
    id?: true
    lookupType?: true
    code?: true
    tenantSchema?: true
    instituteId?: true
    studentId?: true
    enrollmentId?: true
    isRevoked?: true
    createdAt?: true
  }

  export type CredentialLookupCountAggregateInputType = {
    id?: true
    lookupType?: true
    code?: true
    tenantSchema?: true
    instituteId?: true
    studentId?: true
    enrollmentId?: true
    isRevoked?: true
    createdAt?: true
    _all?: true
  }

  export type CredentialLookupAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CredentialLookup to aggregate.
     */
    where?: CredentialLookupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CredentialLookups to fetch.
     */
    orderBy?: CredentialLookupOrderByWithRelationInput | CredentialLookupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CredentialLookupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CredentialLookups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CredentialLookups.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CredentialLookups
    **/
    _count?: true | CredentialLookupCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CredentialLookupMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CredentialLookupMaxAggregateInputType
  }

  export type GetCredentialLookupAggregateType<T extends CredentialLookupAggregateArgs> = {
        [P in keyof T & keyof AggregateCredentialLookup]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCredentialLookup[P]>
      : GetScalarType<T[P], AggregateCredentialLookup[P]>
  }




  export type CredentialLookupGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CredentialLookupWhereInput
    orderBy?: CredentialLookupOrderByWithAggregationInput | CredentialLookupOrderByWithAggregationInput[]
    by: CredentialLookupScalarFieldEnum[] | CredentialLookupScalarFieldEnum
    having?: CredentialLookupScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CredentialLookupCountAggregateInputType | true
    _min?: CredentialLookupMinAggregateInputType
    _max?: CredentialLookupMaxAggregateInputType
  }

  export type CredentialLookupGroupByOutputType = {
    id: string
    lookupType: $Enums.LookupType
    code: string
    tenantSchema: string
    instituteId: string
    studentId: string
    enrollmentId: string | null
    isRevoked: boolean
    createdAt: Date
    _count: CredentialLookupCountAggregateOutputType | null
    _min: CredentialLookupMinAggregateOutputType | null
    _max: CredentialLookupMaxAggregateOutputType | null
  }

  type GetCredentialLookupGroupByPayload<T extends CredentialLookupGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CredentialLookupGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CredentialLookupGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CredentialLookupGroupByOutputType[P]>
            : GetScalarType<T[P], CredentialLookupGroupByOutputType[P]>
        }
      >
    >


  export type CredentialLookupSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    lookupType?: boolean
    code?: boolean
    tenantSchema?: boolean
    instituteId?: boolean
    studentId?: boolean
    enrollmentId?: boolean
    isRevoked?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["credentialLookup"]>

  export type CredentialLookupSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    lookupType?: boolean
    code?: boolean
    tenantSchema?: boolean
    instituteId?: boolean
    studentId?: boolean
    enrollmentId?: boolean
    isRevoked?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["credentialLookup"]>

  export type CredentialLookupSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    lookupType?: boolean
    code?: boolean
    tenantSchema?: boolean
    instituteId?: boolean
    studentId?: boolean
    enrollmentId?: boolean
    isRevoked?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["credentialLookup"]>

  export type CredentialLookupSelectScalar = {
    id?: boolean
    lookupType?: boolean
    code?: boolean
    tenantSchema?: boolean
    instituteId?: boolean
    studentId?: boolean
    enrollmentId?: boolean
    isRevoked?: boolean
    createdAt?: boolean
  }

  export type CredentialLookupOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "lookupType" | "code" | "tenantSchema" | "instituteId" | "studentId" | "enrollmentId" | "isRevoked" | "createdAt", ExtArgs["result"]["credentialLookup"]>

  export type $CredentialLookupPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CredentialLookup"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      lookupType: $Enums.LookupType
      code: string
      tenantSchema: string
      instituteId: string
      studentId: string
      enrollmentId: string | null
      isRevoked: boolean
      createdAt: Date
    }, ExtArgs["result"]["credentialLookup"]>
    composites: {}
  }

  type CredentialLookupGetPayload<S extends boolean | null | undefined | CredentialLookupDefaultArgs> = $Result.GetResult<Prisma.$CredentialLookupPayload, S>

  type CredentialLookupCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CredentialLookupFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CredentialLookupCountAggregateInputType | true
    }

  export interface CredentialLookupDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CredentialLookup'], meta: { name: 'CredentialLookup' } }
    /**
     * Find zero or one CredentialLookup that matches the filter.
     * @param {CredentialLookupFindUniqueArgs} args - Arguments to find a CredentialLookup
     * @example
     * // Get one CredentialLookup
     * const credentialLookup = await prisma.credentialLookup.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CredentialLookupFindUniqueArgs>(args: SelectSubset<T, CredentialLookupFindUniqueArgs<ExtArgs>>): Prisma__CredentialLookupClient<$Result.GetResult<Prisma.$CredentialLookupPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one CredentialLookup that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CredentialLookupFindUniqueOrThrowArgs} args - Arguments to find a CredentialLookup
     * @example
     * // Get one CredentialLookup
     * const credentialLookup = await prisma.credentialLookup.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CredentialLookupFindUniqueOrThrowArgs>(args: SelectSubset<T, CredentialLookupFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CredentialLookupClient<$Result.GetResult<Prisma.$CredentialLookupPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CredentialLookup that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CredentialLookupFindFirstArgs} args - Arguments to find a CredentialLookup
     * @example
     * // Get one CredentialLookup
     * const credentialLookup = await prisma.credentialLookup.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CredentialLookupFindFirstArgs>(args?: SelectSubset<T, CredentialLookupFindFirstArgs<ExtArgs>>): Prisma__CredentialLookupClient<$Result.GetResult<Prisma.$CredentialLookupPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CredentialLookup that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CredentialLookupFindFirstOrThrowArgs} args - Arguments to find a CredentialLookup
     * @example
     * // Get one CredentialLookup
     * const credentialLookup = await prisma.credentialLookup.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CredentialLookupFindFirstOrThrowArgs>(args?: SelectSubset<T, CredentialLookupFindFirstOrThrowArgs<ExtArgs>>): Prisma__CredentialLookupClient<$Result.GetResult<Prisma.$CredentialLookupPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more CredentialLookups that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CredentialLookupFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CredentialLookups
     * const credentialLookups = await prisma.credentialLookup.findMany()
     * 
     * // Get first 10 CredentialLookups
     * const credentialLookups = await prisma.credentialLookup.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const credentialLookupWithIdOnly = await prisma.credentialLookup.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CredentialLookupFindManyArgs>(args?: SelectSubset<T, CredentialLookupFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CredentialLookupPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a CredentialLookup.
     * @param {CredentialLookupCreateArgs} args - Arguments to create a CredentialLookup.
     * @example
     * // Create one CredentialLookup
     * const CredentialLookup = await prisma.credentialLookup.create({
     *   data: {
     *     // ... data to create a CredentialLookup
     *   }
     * })
     * 
     */
    create<T extends CredentialLookupCreateArgs>(args: SelectSubset<T, CredentialLookupCreateArgs<ExtArgs>>): Prisma__CredentialLookupClient<$Result.GetResult<Prisma.$CredentialLookupPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many CredentialLookups.
     * @param {CredentialLookupCreateManyArgs} args - Arguments to create many CredentialLookups.
     * @example
     * // Create many CredentialLookups
     * const credentialLookup = await prisma.credentialLookup.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CredentialLookupCreateManyArgs>(args?: SelectSubset<T, CredentialLookupCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CredentialLookups and returns the data saved in the database.
     * @param {CredentialLookupCreateManyAndReturnArgs} args - Arguments to create many CredentialLookups.
     * @example
     * // Create many CredentialLookups
     * const credentialLookup = await prisma.credentialLookup.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CredentialLookups and only return the `id`
     * const credentialLookupWithIdOnly = await prisma.credentialLookup.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CredentialLookupCreateManyAndReturnArgs>(args?: SelectSubset<T, CredentialLookupCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CredentialLookupPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a CredentialLookup.
     * @param {CredentialLookupDeleteArgs} args - Arguments to delete one CredentialLookup.
     * @example
     * // Delete one CredentialLookup
     * const CredentialLookup = await prisma.credentialLookup.delete({
     *   where: {
     *     // ... filter to delete one CredentialLookup
     *   }
     * })
     * 
     */
    delete<T extends CredentialLookupDeleteArgs>(args: SelectSubset<T, CredentialLookupDeleteArgs<ExtArgs>>): Prisma__CredentialLookupClient<$Result.GetResult<Prisma.$CredentialLookupPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one CredentialLookup.
     * @param {CredentialLookupUpdateArgs} args - Arguments to update one CredentialLookup.
     * @example
     * // Update one CredentialLookup
     * const credentialLookup = await prisma.credentialLookup.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CredentialLookupUpdateArgs>(args: SelectSubset<T, CredentialLookupUpdateArgs<ExtArgs>>): Prisma__CredentialLookupClient<$Result.GetResult<Prisma.$CredentialLookupPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more CredentialLookups.
     * @param {CredentialLookupDeleteManyArgs} args - Arguments to filter CredentialLookups to delete.
     * @example
     * // Delete a few CredentialLookups
     * const { count } = await prisma.credentialLookup.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CredentialLookupDeleteManyArgs>(args?: SelectSubset<T, CredentialLookupDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CredentialLookups.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CredentialLookupUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CredentialLookups
     * const credentialLookup = await prisma.credentialLookup.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CredentialLookupUpdateManyArgs>(args: SelectSubset<T, CredentialLookupUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CredentialLookups and returns the data updated in the database.
     * @param {CredentialLookupUpdateManyAndReturnArgs} args - Arguments to update many CredentialLookups.
     * @example
     * // Update many CredentialLookups
     * const credentialLookup = await prisma.credentialLookup.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more CredentialLookups and only return the `id`
     * const credentialLookupWithIdOnly = await prisma.credentialLookup.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CredentialLookupUpdateManyAndReturnArgs>(args: SelectSubset<T, CredentialLookupUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CredentialLookupPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one CredentialLookup.
     * @param {CredentialLookupUpsertArgs} args - Arguments to update or create a CredentialLookup.
     * @example
     * // Update or create a CredentialLookup
     * const credentialLookup = await prisma.credentialLookup.upsert({
     *   create: {
     *     // ... data to create a CredentialLookup
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CredentialLookup we want to update
     *   }
     * })
     */
    upsert<T extends CredentialLookupUpsertArgs>(args: SelectSubset<T, CredentialLookupUpsertArgs<ExtArgs>>): Prisma__CredentialLookupClient<$Result.GetResult<Prisma.$CredentialLookupPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of CredentialLookups.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CredentialLookupCountArgs} args - Arguments to filter CredentialLookups to count.
     * @example
     * // Count the number of CredentialLookups
     * const count = await prisma.credentialLookup.count({
     *   where: {
     *     // ... the filter for the CredentialLookups we want to count
     *   }
     * })
    **/
    count<T extends CredentialLookupCountArgs>(
      args?: Subset<T, CredentialLookupCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CredentialLookupCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CredentialLookup.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CredentialLookupAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CredentialLookupAggregateArgs>(args: Subset<T, CredentialLookupAggregateArgs>): Prisma.PrismaPromise<GetCredentialLookupAggregateType<T>>

    /**
     * Group by CredentialLookup.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CredentialLookupGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CredentialLookupGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CredentialLookupGroupByArgs['orderBy'] }
        : { orderBy?: CredentialLookupGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CredentialLookupGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCredentialLookupGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CredentialLookup model
   */
  readonly fields: CredentialLookupFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CredentialLookup.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CredentialLookupClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the CredentialLookup model
   */
  interface CredentialLookupFieldRefs {
    readonly id: FieldRef<"CredentialLookup", 'String'>
    readonly lookupType: FieldRef<"CredentialLookup", 'LookupType'>
    readonly code: FieldRef<"CredentialLookup", 'String'>
    readonly tenantSchema: FieldRef<"CredentialLookup", 'String'>
    readonly instituteId: FieldRef<"CredentialLookup", 'String'>
    readonly studentId: FieldRef<"CredentialLookup", 'String'>
    readonly enrollmentId: FieldRef<"CredentialLookup", 'String'>
    readonly isRevoked: FieldRef<"CredentialLookup", 'Boolean'>
    readonly createdAt: FieldRef<"CredentialLookup", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * CredentialLookup findUnique
   */
  export type CredentialLookupFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CredentialLookup
     */
    select?: CredentialLookupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CredentialLookup
     */
    omit?: CredentialLookupOmit<ExtArgs> | null
    /**
     * Filter, which CredentialLookup to fetch.
     */
    where: CredentialLookupWhereUniqueInput
  }

  /**
   * CredentialLookup findUniqueOrThrow
   */
  export type CredentialLookupFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CredentialLookup
     */
    select?: CredentialLookupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CredentialLookup
     */
    omit?: CredentialLookupOmit<ExtArgs> | null
    /**
     * Filter, which CredentialLookup to fetch.
     */
    where: CredentialLookupWhereUniqueInput
  }

  /**
   * CredentialLookup findFirst
   */
  export type CredentialLookupFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CredentialLookup
     */
    select?: CredentialLookupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CredentialLookup
     */
    omit?: CredentialLookupOmit<ExtArgs> | null
    /**
     * Filter, which CredentialLookup to fetch.
     */
    where?: CredentialLookupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CredentialLookups to fetch.
     */
    orderBy?: CredentialLookupOrderByWithRelationInput | CredentialLookupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CredentialLookups.
     */
    cursor?: CredentialLookupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CredentialLookups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CredentialLookups.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CredentialLookups.
     */
    distinct?: CredentialLookupScalarFieldEnum | CredentialLookupScalarFieldEnum[]
  }

  /**
   * CredentialLookup findFirstOrThrow
   */
  export type CredentialLookupFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CredentialLookup
     */
    select?: CredentialLookupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CredentialLookup
     */
    omit?: CredentialLookupOmit<ExtArgs> | null
    /**
     * Filter, which CredentialLookup to fetch.
     */
    where?: CredentialLookupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CredentialLookups to fetch.
     */
    orderBy?: CredentialLookupOrderByWithRelationInput | CredentialLookupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CredentialLookups.
     */
    cursor?: CredentialLookupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CredentialLookups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CredentialLookups.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CredentialLookups.
     */
    distinct?: CredentialLookupScalarFieldEnum | CredentialLookupScalarFieldEnum[]
  }

  /**
   * CredentialLookup findMany
   */
  export type CredentialLookupFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CredentialLookup
     */
    select?: CredentialLookupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CredentialLookup
     */
    omit?: CredentialLookupOmit<ExtArgs> | null
    /**
     * Filter, which CredentialLookups to fetch.
     */
    where?: CredentialLookupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CredentialLookups to fetch.
     */
    orderBy?: CredentialLookupOrderByWithRelationInput | CredentialLookupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CredentialLookups.
     */
    cursor?: CredentialLookupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CredentialLookups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CredentialLookups.
     */
    skip?: number
    distinct?: CredentialLookupScalarFieldEnum | CredentialLookupScalarFieldEnum[]
  }

  /**
   * CredentialLookup create
   */
  export type CredentialLookupCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CredentialLookup
     */
    select?: CredentialLookupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CredentialLookup
     */
    omit?: CredentialLookupOmit<ExtArgs> | null
    /**
     * The data needed to create a CredentialLookup.
     */
    data: XOR<CredentialLookupCreateInput, CredentialLookupUncheckedCreateInput>
  }

  /**
   * CredentialLookup createMany
   */
  export type CredentialLookupCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CredentialLookups.
     */
    data: CredentialLookupCreateManyInput | CredentialLookupCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CredentialLookup createManyAndReturn
   */
  export type CredentialLookupCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CredentialLookup
     */
    select?: CredentialLookupSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CredentialLookup
     */
    omit?: CredentialLookupOmit<ExtArgs> | null
    /**
     * The data used to create many CredentialLookups.
     */
    data: CredentialLookupCreateManyInput | CredentialLookupCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CredentialLookup update
   */
  export type CredentialLookupUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CredentialLookup
     */
    select?: CredentialLookupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CredentialLookup
     */
    omit?: CredentialLookupOmit<ExtArgs> | null
    /**
     * The data needed to update a CredentialLookup.
     */
    data: XOR<CredentialLookupUpdateInput, CredentialLookupUncheckedUpdateInput>
    /**
     * Choose, which CredentialLookup to update.
     */
    where: CredentialLookupWhereUniqueInput
  }

  /**
   * CredentialLookup updateMany
   */
  export type CredentialLookupUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CredentialLookups.
     */
    data: XOR<CredentialLookupUpdateManyMutationInput, CredentialLookupUncheckedUpdateManyInput>
    /**
     * Filter which CredentialLookups to update
     */
    where?: CredentialLookupWhereInput
    /**
     * Limit how many CredentialLookups to update.
     */
    limit?: number
  }

  /**
   * CredentialLookup updateManyAndReturn
   */
  export type CredentialLookupUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CredentialLookup
     */
    select?: CredentialLookupSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CredentialLookup
     */
    omit?: CredentialLookupOmit<ExtArgs> | null
    /**
     * The data used to update CredentialLookups.
     */
    data: XOR<CredentialLookupUpdateManyMutationInput, CredentialLookupUncheckedUpdateManyInput>
    /**
     * Filter which CredentialLookups to update
     */
    where?: CredentialLookupWhereInput
    /**
     * Limit how many CredentialLookups to update.
     */
    limit?: number
  }

  /**
   * CredentialLookup upsert
   */
  export type CredentialLookupUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CredentialLookup
     */
    select?: CredentialLookupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CredentialLookup
     */
    omit?: CredentialLookupOmit<ExtArgs> | null
    /**
     * The filter to search for the CredentialLookup to update in case it exists.
     */
    where: CredentialLookupWhereUniqueInput
    /**
     * In case the CredentialLookup found by the `where` argument doesn't exist, create a new CredentialLookup with this data.
     */
    create: XOR<CredentialLookupCreateInput, CredentialLookupUncheckedCreateInput>
    /**
     * In case the CredentialLookup was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CredentialLookupUpdateInput, CredentialLookupUncheckedUpdateInput>
  }

  /**
   * CredentialLookup delete
   */
  export type CredentialLookupDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CredentialLookup
     */
    select?: CredentialLookupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CredentialLookup
     */
    omit?: CredentialLookupOmit<ExtArgs> | null
    /**
     * Filter which CredentialLookup to delete.
     */
    where: CredentialLookupWhereUniqueInput
  }

  /**
   * CredentialLookup deleteMany
   */
  export type CredentialLookupDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CredentialLookups to delete
     */
    where?: CredentialLookupWhereInput
    /**
     * Limit how many CredentialLookups to delete.
     */
    limit?: number
  }

  /**
   * CredentialLookup without action
   */
  export type CredentialLookupDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CredentialLookup
     */
    select?: CredentialLookupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CredentialLookup
     */
    omit?: CredentialLookupOmit<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const AdminUserScalarFieldEnum: {
    id: 'id',
    fullName: 'fullName',
    email: 'email',
    passwordHash: 'passwordHash',
    role: 'role',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type AdminUserScalarFieldEnum = (typeof AdminUserScalarFieldEnum)[keyof typeof AdminUserScalarFieldEnum]


  export const InstituteRequestScalarFieldEnum: {
    id: 'id',
    instituteName: 'instituteName',
    contactPerson: 'contactPerson',
    email: 'email',
    phone: 'phone',
    address: 'address',
    notes: 'notes',
    status: 'status',
    reviewedById: 'reviewedById',
    reviewedAt: 'reviewedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type InstituteRequestScalarFieldEnum = (typeof InstituteRequestScalarFieldEnum)[keyof typeof InstituteRequestScalarFieldEnum]


  export const InstituteScalarFieldEnum: {
    id: 'id',
    seqNumber: 'seqNumber',
    name: 'name',
    slug: 'slug',
    schemaName: 'schemaName',
    logoUrl: 'logoUrl',
    shortDescription: 'shortDescription',
    email: 'email',
    phone: 'phone',
    address: 'address',
    isPublishedOnWeb: 'isPublishedOnWeb',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type InstituteScalarFieldEnum = (typeof InstituteScalarFieldEnum)[keyof typeof InstituteScalarFieldEnum]


  export const PricingTemplateScalarFieldEnum: {
    id: 'id',
    name: 'name',
    currency: 'currency',
    perStudentFee: 'perStudentFee',
    isInstallment: 'isInstallment',
    description: 'description',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type PricingTemplateScalarFieldEnum = (typeof PricingTemplateScalarFieldEnum)[keyof typeof PricingTemplateScalarFieldEnum]


  export const PricingInstallmentScalarFieldEnum: {
    id: 'id',
    templateId: 'templateId',
    monthNumber: 'monthNumber',
    amount: 'amount',
    label: 'label'
  };

  export type PricingInstallmentScalarFieldEnum = (typeof PricingInstallmentScalarFieldEnum)[keyof typeof PricingInstallmentScalarFieldEnum]


  export const GradingScaleScalarFieldEnum: {
    id: 'id',
    name: 'name',
    isDefault: 'isDefault',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type GradingScaleScalarFieldEnum = (typeof GradingScaleScalarFieldEnum)[keyof typeof GradingScaleScalarFieldEnum]


  export const GradingRuleScalarFieldEnum: {
    id: 'id',
    scaleId: 'scaleId',
    grade: 'grade',
    minMark: 'minMark',
    maxMark: 'maxMark',
    isPass: 'isPass',
    sortOrder: 'sortOrder'
  };

  export type GradingRuleScalarFieldEnum = (typeof GradingRuleScalarFieldEnum)[keyof typeof GradingRuleScalarFieldEnum]


  export const CredentialLookupScalarFieldEnum: {
    id: 'id',
    lookupType: 'lookupType',
    code: 'code',
    tenantSchema: 'tenantSchema',
    instituteId: 'instituteId',
    studentId: 'studentId',
    enrollmentId: 'enrollmentId',
    isRevoked: 'isRevoked',
    createdAt: 'createdAt'
  };

  export type CredentialLookupScalarFieldEnum = (typeof CredentialLookupScalarFieldEnum)[keyof typeof CredentialLookupScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'AdminRole'
   */
  export type EnumAdminRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AdminRole'>
    


  /**
   * Reference to a field of type 'AdminRole[]'
   */
  export type ListEnumAdminRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AdminRole[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'RequestStatus'
   */
  export type EnumRequestStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'RequestStatus'>
    


  /**
   * Reference to a field of type 'RequestStatus[]'
   */
  export type ListEnumRequestStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'RequestStatus[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'Decimal[]'
   */
  export type ListDecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal[]'>
    


  /**
   * Reference to a field of type 'LookupType'
   */
  export type EnumLookupTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'LookupType'>
    


  /**
   * Reference to a field of type 'LookupType[]'
   */
  export type ListEnumLookupTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'LookupType[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type AdminUserWhereInput = {
    AND?: AdminUserWhereInput | AdminUserWhereInput[]
    OR?: AdminUserWhereInput[]
    NOT?: AdminUserWhereInput | AdminUserWhereInput[]
    id?: StringFilter<"AdminUser"> | string
    fullName?: StringFilter<"AdminUser"> | string
    email?: StringFilter<"AdminUser"> | string
    passwordHash?: StringFilter<"AdminUser"> | string
    role?: EnumAdminRoleFilter<"AdminUser"> | $Enums.AdminRole
    isActive?: BoolFilter<"AdminUser"> | boolean
    createdAt?: DateTimeFilter<"AdminUser"> | Date | string
    updatedAt?: DateTimeFilter<"AdminUser"> | Date | string
  }

  export type AdminUserOrderByWithRelationInput = {
    id?: SortOrder
    fullName?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    role?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AdminUserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    AND?: AdminUserWhereInput | AdminUserWhereInput[]
    OR?: AdminUserWhereInput[]
    NOT?: AdminUserWhereInput | AdminUserWhereInput[]
    fullName?: StringFilter<"AdminUser"> | string
    passwordHash?: StringFilter<"AdminUser"> | string
    role?: EnumAdminRoleFilter<"AdminUser"> | $Enums.AdminRole
    isActive?: BoolFilter<"AdminUser"> | boolean
    createdAt?: DateTimeFilter<"AdminUser"> | Date | string
    updatedAt?: DateTimeFilter<"AdminUser"> | Date | string
  }, "id" | "email">

  export type AdminUserOrderByWithAggregationInput = {
    id?: SortOrder
    fullName?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    role?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: AdminUserCountOrderByAggregateInput
    _max?: AdminUserMaxOrderByAggregateInput
    _min?: AdminUserMinOrderByAggregateInput
  }

  export type AdminUserScalarWhereWithAggregatesInput = {
    AND?: AdminUserScalarWhereWithAggregatesInput | AdminUserScalarWhereWithAggregatesInput[]
    OR?: AdminUserScalarWhereWithAggregatesInput[]
    NOT?: AdminUserScalarWhereWithAggregatesInput | AdminUserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"AdminUser"> | string
    fullName?: StringWithAggregatesFilter<"AdminUser"> | string
    email?: StringWithAggregatesFilter<"AdminUser"> | string
    passwordHash?: StringWithAggregatesFilter<"AdminUser"> | string
    role?: EnumAdminRoleWithAggregatesFilter<"AdminUser"> | $Enums.AdminRole
    isActive?: BoolWithAggregatesFilter<"AdminUser"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"AdminUser"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"AdminUser"> | Date | string
  }

  export type InstituteRequestWhereInput = {
    AND?: InstituteRequestWhereInput | InstituteRequestWhereInput[]
    OR?: InstituteRequestWhereInput[]
    NOT?: InstituteRequestWhereInput | InstituteRequestWhereInput[]
    id?: StringFilter<"InstituteRequest"> | string
    instituteName?: StringFilter<"InstituteRequest"> | string
    contactPerson?: StringFilter<"InstituteRequest"> | string
    email?: StringFilter<"InstituteRequest"> | string
    phone?: StringFilter<"InstituteRequest"> | string
    address?: StringNullableFilter<"InstituteRequest"> | string | null
    notes?: StringNullableFilter<"InstituteRequest"> | string | null
    status?: EnumRequestStatusFilter<"InstituteRequest"> | $Enums.RequestStatus
    reviewedById?: StringNullableFilter<"InstituteRequest"> | string | null
    reviewedAt?: DateTimeNullableFilter<"InstituteRequest"> | Date | string | null
    createdAt?: DateTimeFilter<"InstituteRequest"> | Date | string
    updatedAt?: DateTimeFilter<"InstituteRequest"> | Date | string
  }

  export type InstituteRequestOrderByWithRelationInput = {
    id?: SortOrder
    instituteName?: SortOrder
    contactPerson?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    address?: SortOrderInput | SortOrder
    notes?: SortOrderInput | SortOrder
    status?: SortOrder
    reviewedById?: SortOrderInput | SortOrder
    reviewedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type InstituteRequestWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: InstituteRequestWhereInput | InstituteRequestWhereInput[]
    OR?: InstituteRequestWhereInput[]
    NOT?: InstituteRequestWhereInput | InstituteRequestWhereInput[]
    instituteName?: StringFilter<"InstituteRequest"> | string
    contactPerson?: StringFilter<"InstituteRequest"> | string
    email?: StringFilter<"InstituteRequest"> | string
    phone?: StringFilter<"InstituteRequest"> | string
    address?: StringNullableFilter<"InstituteRequest"> | string | null
    notes?: StringNullableFilter<"InstituteRequest"> | string | null
    status?: EnumRequestStatusFilter<"InstituteRequest"> | $Enums.RequestStatus
    reviewedById?: StringNullableFilter<"InstituteRequest"> | string | null
    reviewedAt?: DateTimeNullableFilter<"InstituteRequest"> | Date | string | null
    createdAt?: DateTimeFilter<"InstituteRequest"> | Date | string
    updatedAt?: DateTimeFilter<"InstituteRequest"> | Date | string
  }, "id">

  export type InstituteRequestOrderByWithAggregationInput = {
    id?: SortOrder
    instituteName?: SortOrder
    contactPerson?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    address?: SortOrderInput | SortOrder
    notes?: SortOrderInput | SortOrder
    status?: SortOrder
    reviewedById?: SortOrderInput | SortOrder
    reviewedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: InstituteRequestCountOrderByAggregateInput
    _max?: InstituteRequestMaxOrderByAggregateInput
    _min?: InstituteRequestMinOrderByAggregateInput
  }

  export type InstituteRequestScalarWhereWithAggregatesInput = {
    AND?: InstituteRequestScalarWhereWithAggregatesInput | InstituteRequestScalarWhereWithAggregatesInput[]
    OR?: InstituteRequestScalarWhereWithAggregatesInput[]
    NOT?: InstituteRequestScalarWhereWithAggregatesInput | InstituteRequestScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"InstituteRequest"> | string
    instituteName?: StringWithAggregatesFilter<"InstituteRequest"> | string
    contactPerson?: StringWithAggregatesFilter<"InstituteRequest"> | string
    email?: StringWithAggregatesFilter<"InstituteRequest"> | string
    phone?: StringWithAggregatesFilter<"InstituteRequest"> | string
    address?: StringNullableWithAggregatesFilter<"InstituteRequest"> | string | null
    notes?: StringNullableWithAggregatesFilter<"InstituteRequest"> | string | null
    status?: EnumRequestStatusWithAggregatesFilter<"InstituteRequest"> | $Enums.RequestStatus
    reviewedById?: StringNullableWithAggregatesFilter<"InstituteRequest"> | string | null
    reviewedAt?: DateTimeNullableWithAggregatesFilter<"InstituteRequest"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"InstituteRequest"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"InstituteRequest"> | Date | string
  }

  export type InstituteWhereInput = {
    AND?: InstituteWhereInput | InstituteWhereInput[]
    OR?: InstituteWhereInput[]
    NOT?: InstituteWhereInput | InstituteWhereInput[]
    id?: StringFilter<"Institute"> | string
    seqNumber?: IntFilter<"Institute"> | number
    name?: StringFilter<"Institute"> | string
    slug?: StringFilter<"Institute"> | string
    schemaName?: StringFilter<"Institute"> | string
    logoUrl?: StringNullableFilter<"Institute"> | string | null
    shortDescription?: StringNullableFilter<"Institute"> | string | null
    email?: StringNullableFilter<"Institute"> | string | null
    phone?: StringNullableFilter<"Institute"> | string | null
    address?: StringNullableFilter<"Institute"> | string | null
    isPublishedOnWeb?: BoolFilter<"Institute"> | boolean
    isActive?: BoolFilter<"Institute"> | boolean
    createdAt?: DateTimeFilter<"Institute"> | Date | string
    updatedAt?: DateTimeFilter<"Institute"> | Date | string
  }

  export type InstituteOrderByWithRelationInput = {
    id?: SortOrder
    seqNumber?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    schemaName?: SortOrder
    logoUrl?: SortOrderInput | SortOrder
    shortDescription?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    phone?: SortOrderInput | SortOrder
    address?: SortOrderInput | SortOrder
    isPublishedOnWeb?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type InstituteWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    seqNumber?: number
    slug?: string
    schemaName?: string
    AND?: InstituteWhereInput | InstituteWhereInput[]
    OR?: InstituteWhereInput[]
    NOT?: InstituteWhereInput | InstituteWhereInput[]
    name?: StringFilter<"Institute"> | string
    logoUrl?: StringNullableFilter<"Institute"> | string | null
    shortDescription?: StringNullableFilter<"Institute"> | string | null
    email?: StringNullableFilter<"Institute"> | string | null
    phone?: StringNullableFilter<"Institute"> | string | null
    address?: StringNullableFilter<"Institute"> | string | null
    isPublishedOnWeb?: BoolFilter<"Institute"> | boolean
    isActive?: BoolFilter<"Institute"> | boolean
    createdAt?: DateTimeFilter<"Institute"> | Date | string
    updatedAt?: DateTimeFilter<"Institute"> | Date | string
  }, "id" | "seqNumber" | "slug" | "schemaName">

  export type InstituteOrderByWithAggregationInput = {
    id?: SortOrder
    seqNumber?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    schemaName?: SortOrder
    logoUrl?: SortOrderInput | SortOrder
    shortDescription?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    phone?: SortOrderInput | SortOrder
    address?: SortOrderInput | SortOrder
    isPublishedOnWeb?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: InstituteCountOrderByAggregateInput
    _avg?: InstituteAvgOrderByAggregateInput
    _max?: InstituteMaxOrderByAggregateInput
    _min?: InstituteMinOrderByAggregateInput
    _sum?: InstituteSumOrderByAggregateInput
  }

  export type InstituteScalarWhereWithAggregatesInput = {
    AND?: InstituteScalarWhereWithAggregatesInput | InstituteScalarWhereWithAggregatesInput[]
    OR?: InstituteScalarWhereWithAggregatesInput[]
    NOT?: InstituteScalarWhereWithAggregatesInput | InstituteScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Institute"> | string
    seqNumber?: IntWithAggregatesFilter<"Institute"> | number
    name?: StringWithAggregatesFilter<"Institute"> | string
    slug?: StringWithAggregatesFilter<"Institute"> | string
    schemaName?: StringWithAggregatesFilter<"Institute"> | string
    logoUrl?: StringNullableWithAggregatesFilter<"Institute"> | string | null
    shortDescription?: StringNullableWithAggregatesFilter<"Institute"> | string | null
    email?: StringNullableWithAggregatesFilter<"Institute"> | string | null
    phone?: StringNullableWithAggregatesFilter<"Institute"> | string | null
    address?: StringNullableWithAggregatesFilter<"Institute"> | string | null
    isPublishedOnWeb?: BoolWithAggregatesFilter<"Institute"> | boolean
    isActive?: BoolWithAggregatesFilter<"Institute"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"Institute"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Institute"> | Date | string
  }

  export type PricingTemplateWhereInput = {
    AND?: PricingTemplateWhereInput | PricingTemplateWhereInput[]
    OR?: PricingTemplateWhereInput[]
    NOT?: PricingTemplateWhereInput | PricingTemplateWhereInput[]
    id?: StringFilter<"PricingTemplate"> | string
    name?: StringFilter<"PricingTemplate"> | string
    currency?: StringFilter<"PricingTemplate"> | string
    perStudentFee?: DecimalFilter<"PricingTemplate"> | Decimal | DecimalJsLike | number | string
    isInstallment?: BoolFilter<"PricingTemplate"> | boolean
    description?: StringNullableFilter<"PricingTemplate"> | string | null
    isActive?: BoolFilter<"PricingTemplate"> | boolean
    createdAt?: DateTimeFilter<"PricingTemplate"> | Date | string
    updatedAt?: DateTimeFilter<"PricingTemplate"> | Date | string
    installments?: PricingInstallmentListRelationFilter
  }

  export type PricingTemplateOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    currency?: SortOrder
    perStudentFee?: SortOrder
    isInstallment?: SortOrder
    description?: SortOrderInput | SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    installments?: PricingInstallmentOrderByRelationAggregateInput
  }

  export type PricingTemplateWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: PricingTemplateWhereInput | PricingTemplateWhereInput[]
    OR?: PricingTemplateWhereInput[]
    NOT?: PricingTemplateWhereInput | PricingTemplateWhereInput[]
    name?: StringFilter<"PricingTemplate"> | string
    currency?: StringFilter<"PricingTemplate"> | string
    perStudentFee?: DecimalFilter<"PricingTemplate"> | Decimal | DecimalJsLike | number | string
    isInstallment?: BoolFilter<"PricingTemplate"> | boolean
    description?: StringNullableFilter<"PricingTemplate"> | string | null
    isActive?: BoolFilter<"PricingTemplate"> | boolean
    createdAt?: DateTimeFilter<"PricingTemplate"> | Date | string
    updatedAt?: DateTimeFilter<"PricingTemplate"> | Date | string
    installments?: PricingInstallmentListRelationFilter
  }, "id">

  export type PricingTemplateOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    currency?: SortOrder
    perStudentFee?: SortOrder
    isInstallment?: SortOrder
    description?: SortOrderInput | SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: PricingTemplateCountOrderByAggregateInput
    _avg?: PricingTemplateAvgOrderByAggregateInput
    _max?: PricingTemplateMaxOrderByAggregateInput
    _min?: PricingTemplateMinOrderByAggregateInput
    _sum?: PricingTemplateSumOrderByAggregateInput
  }

  export type PricingTemplateScalarWhereWithAggregatesInput = {
    AND?: PricingTemplateScalarWhereWithAggregatesInput | PricingTemplateScalarWhereWithAggregatesInput[]
    OR?: PricingTemplateScalarWhereWithAggregatesInput[]
    NOT?: PricingTemplateScalarWhereWithAggregatesInput | PricingTemplateScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"PricingTemplate"> | string
    name?: StringWithAggregatesFilter<"PricingTemplate"> | string
    currency?: StringWithAggregatesFilter<"PricingTemplate"> | string
    perStudentFee?: DecimalWithAggregatesFilter<"PricingTemplate"> | Decimal | DecimalJsLike | number | string
    isInstallment?: BoolWithAggregatesFilter<"PricingTemplate"> | boolean
    description?: StringNullableWithAggregatesFilter<"PricingTemplate"> | string | null
    isActive?: BoolWithAggregatesFilter<"PricingTemplate"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"PricingTemplate"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"PricingTemplate"> | Date | string
  }

  export type PricingInstallmentWhereInput = {
    AND?: PricingInstallmentWhereInput | PricingInstallmentWhereInput[]
    OR?: PricingInstallmentWhereInput[]
    NOT?: PricingInstallmentWhereInput | PricingInstallmentWhereInput[]
    id?: StringFilter<"PricingInstallment"> | string
    templateId?: StringFilter<"PricingInstallment"> | string
    monthNumber?: IntFilter<"PricingInstallment"> | number
    amount?: DecimalFilter<"PricingInstallment"> | Decimal | DecimalJsLike | number | string
    label?: StringNullableFilter<"PricingInstallment"> | string | null
    template?: XOR<PricingTemplateScalarRelationFilter, PricingTemplateWhereInput>
  }

  export type PricingInstallmentOrderByWithRelationInput = {
    id?: SortOrder
    templateId?: SortOrder
    monthNumber?: SortOrder
    amount?: SortOrder
    label?: SortOrderInput | SortOrder
    template?: PricingTemplateOrderByWithRelationInput
  }

  export type PricingInstallmentWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    templateId_monthNumber?: PricingInstallmentTemplateIdMonthNumberCompoundUniqueInput
    AND?: PricingInstallmentWhereInput | PricingInstallmentWhereInput[]
    OR?: PricingInstallmentWhereInput[]
    NOT?: PricingInstallmentWhereInput | PricingInstallmentWhereInput[]
    templateId?: StringFilter<"PricingInstallment"> | string
    monthNumber?: IntFilter<"PricingInstallment"> | number
    amount?: DecimalFilter<"PricingInstallment"> | Decimal | DecimalJsLike | number | string
    label?: StringNullableFilter<"PricingInstallment"> | string | null
    template?: XOR<PricingTemplateScalarRelationFilter, PricingTemplateWhereInput>
  }, "id" | "templateId_monthNumber">

  export type PricingInstallmentOrderByWithAggregationInput = {
    id?: SortOrder
    templateId?: SortOrder
    monthNumber?: SortOrder
    amount?: SortOrder
    label?: SortOrderInput | SortOrder
    _count?: PricingInstallmentCountOrderByAggregateInput
    _avg?: PricingInstallmentAvgOrderByAggregateInput
    _max?: PricingInstallmentMaxOrderByAggregateInput
    _min?: PricingInstallmentMinOrderByAggregateInput
    _sum?: PricingInstallmentSumOrderByAggregateInput
  }

  export type PricingInstallmentScalarWhereWithAggregatesInput = {
    AND?: PricingInstallmentScalarWhereWithAggregatesInput | PricingInstallmentScalarWhereWithAggregatesInput[]
    OR?: PricingInstallmentScalarWhereWithAggregatesInput[]
    NOT?: PricingInstallmentScalarWhereWithAggregatesInput | PricingInstallmentScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"PricingInstallment"> | string
    templateId?: StringWithAggregatesFilter<"PricingInstallment"> | string
    monthNumber?: IntWithAggregatesFilter<"PricingInstallment"> | number
    amount?: DecimalWithAggregatesFilter<"PricingInstallment"> | Decimal | DecimalJsLike | number | string
    label?: StringNullableWithAggregatesFilter<"PricingInstallment"> | string | null
  }

  export type GradingScaleWhereInput = {
    AND?: GradingScaleWhereInput | GradingScaleWhereInput[]
    OR?: GradingScaleWhereInput[]
    NOT?: GradingScaleWhereInput | GradingScaleWhereInput[]
    id?: StringFilter<"GradingScale"> | string
    name?: StringFilter<"GradingScale"> | string
    isDefault?: BoolFilter<"GradingScale"> | boolean
    createdAt?: DateTimeFilter<"GradingScale"> | Date | string
    updatedAt?: DateTimeFilter<"GradingScale"> | Date | string
    rules?: GradingRuleListRelationFilter
  }

  export type GradingScaleOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    isDefault?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    rules?: GradingRuleOrderByRelationAggregateInput
  }

  export type GradingScaleWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: GradingScaleWhereInput | GradingScaleWhereInput[]
    OR?: GradingScaleWhereInput[]
    NOT?: GradingScaleWhereInput | GradingScaleWhereInput[]
    name?: StringFilter<"GradingScale"> | string
    isDefault?: BoolFilter<"GradingScale"> | boolean
    createdAt?: DateTimeFilter<"GradingScale"> | Date | string
    updatedAt?: DateTimeFilter<"GradingScale"> | Date | string
    rules?: GradingRuleListRelationFilter
  }, "id">

  export type GradingScaleOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    isDefault?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: GradingScaleCountOrderByAggregateInput
    _max?: GradingScaleMaxOrderByAggregateInput
    _min?: GradingScaleMinOrderByAggregateInput
  }

  export type GradingScaleScalarWhereWithAggregatesInput = {
    AND?: GradingScaleScalarWhereWithAggregatesInput | GradingScaleScalarWhereWithAggregatesInput[]
    OR?: GradingScaleScalarWhereWithAggregatesInput[]
    NOT?: GradingScaleScalarWhereWithAggregatesInput | GradingScaleScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"GradingScale"> | string
    name?: StringWithAggregatesFilter<"GradingScale"> | string
    isDefault?: BoolWithAggregatesFilter<"GradingScale"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"GradingScale"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"GradingScale"> | Date | string
  }

  export type GradingRuleWhereInput = {
    AND?: GradingRuleWhereInput | GradingRuleWhereInput[]
    OR?: GradingRuleWhereInput[]
    NOT?: GradingRuleWhereInput | GradingRuleWhereInput[]
    id?: StringFilter<"GradingRule"> | string
    scaleId?: StringFilter<"GradingRule"> | string
    grade?: StringFilter<"GradingRule"> | string
    minMark?: IntFilter<"GradingRule"> | number
    maxMark?: IntFilter<"GradingRule"> | number
    isPass?: BoolFilter<"GradingRule"> | boolean
    sortOrder?: IntFilter<"GradingRule"> | number
    scale?: XOR<GradingScaleScalarRelationFilter, GradingScaleWhereInput>
  }

  export type GradingRuleOrderByWithRelationInput = {
    id?: SortOrder
    scaleId?: SortOrder
    grade?: SortOrder
    minMark?: SortOrder
    maxMark?: SortOrder
    isPass?: SortOrder
    sortOrder?: SortOrder
    scale?: GradingScaleOrderByWithRelationInput
  }

  export type GradingRuleWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: GradingRuleWhereInput | GradingRuleWhereInput[]
    OR?: GradingRuleWhereInput[]
    NOT?: GradingRuleWhereInput | GradingRuleWhereInput[]
    scaleId?: StringFilter<"GradingRule"> | string
    grade?: StringFilter<"GradingRule"> | string
    minMark?: IntFilter<"GradingRule"> | number
    maxMark?: IntFilter<"GradingRule"> | number
    isPass?: BoolFilter<"GradingRule"> | boolean
    sortOrder?: IntFilter<"GradingRule"> | number
    scale?: XOR<GradingScaleScalarRelationFilter, GradingScaleWhereInput>
  }, "id">

  export type GradingRuleOrderByWithAggregationInput = {
    id?: SortOrder
    scaleId?: SortOrder
    grade?: SortOrder
    minMark?: SortOrder
    maxMark?: SortOrder
    isPass?: SortOrder
    sortOrder?: SortOrder
    _count?: GradingRuleCountOrderByAggregateInput
    _avg?: GradingRuleAvgOrderByAggregateInput
    _max?: GradingRuleMaxOrderByAggregateInput
    _min?: GradingRuleMinOrderByAggregateInput
    _sum?: GradingRuleSumOrderByAggregateInput
  }

  export type GradingRuleScalarWhereWithAggregatesInput = {
    AND?: GradingRuleScalarWhereWithAggregatesInput | GradingRuleScalarWhereWithAggregatesInput[]
    OR?: GradingRuleScalarWhereWithAggregatesInput[]
    NOT?: GradingRuleScalarWhereWithAggregatesInput | GradingRuleScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"GradingRule"> | string
    scaleId?: StringWithAggregatesFilter<"GradingRule"> | string
    grade?: StringWithAggregatesFilter<"GradingRule"> | string
    minMark?: IntWithAggregatesFilter<"GradingRule"> | number
    maxMark?: IntWithAggregatesFilter<"GradingRule"> | number
    isPass?: BoolWithAggregatesFilter<"GradingRule"> | boolean
    sortOrder?: IntWithAggregatesFilter<"GradingRule"> | number
  }

  export type CredentialLookupWhereInput = {
    AND?: CredentialLookupWhereInput | CredentialLookupWhereInput[]
    OR?: CredentialLookupWhereInput[]
    NOT?: CredentialLookupWhereInput | CredentialLookupWhereInput[]
    id?: StringFilter<"CredentialLookup"> | string
    lookupType?: EnumLookupTypeFilter<"CredentialLookup"> | $Enums.LookupType
    code?: StringFilter<"CredentialLookup"> | string
    tenantSchema?: StringFilter<"CredentialLookup"> | string
    instituteId?: StringFilter<"CredentialLookup"> | string
    studentId?: StringFilter<"CredentialLookup"> | string
    enrollmentId?: StringNullableFilter<"CredentialLookup"> | string | null
    isRevoked?: BoolFilter<"CredentialLookup"> | boolean
    createdAt?: DateTimeFilter<"CredentialLookup"> | Date | string
  }

  export type CredentialLookupOrderByWithRelationInput = {
    id?: SortOrder
    lookupType?: SortOrder
    code?: SortOrder
    tenantSchema?: SortOrder
    instituteId?: SortOrder
    studentId?: SortOrder
    enrollmentId?: SortOrderInput | SortOrder
    isRevoked?: SortOrder
    createdAt?: SortOrder
  }

  export type CredentialLookupWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    code?: string
    AND?: CredentialLookupWhereInput | CredentialLookupWhereInput[]
    OR?: CredentialLookupWhereInput[]
    NOT?: CredentialLookupWhereInput | CredentialLookupWhereInput[]
    lookupType?: EnumLookupTypeFilter<"CredentialLookup"> | $Enums.LookupType
    tenantSchema?: StringFilter<"CredentialLookup"> | string
    instituteId?: StringFilter<"CredentialLookup"> | string
    studentId?: StringFilter<"CredentialLookup"> | string
    enrollmentId?: StringNullableFilter<"CredentialLookup"> | string | null
    isRevoked?: BoolFilter<"CredentialLookup"> | boolean
    createdAt?: DateTimeFilter<"CredentialLookup"> | Date | string
  }, "id" | "code">

  export type CredentialLookupOrderByWithAggregationInput = {
    id?: SortOrder
    lookupType?: SortOrder
    code?: SortOrder
    tenantSchema?: SortOrder
    instituteId?: SortOrder
    studentId?: SortOrder
    enrollmentId?: SortOrderInput | SortOrder
    isRevoked?: SortOrder
    createdAt?: SortOrder
    _count?: CredentialLookupCountOrderByAggregateInput
    _max?: CredentialLookupMaxOrderByAggregateInput
    _min?: CredentialLookupMinOrderByAggregateInput
  }

  export type CredentialLookupScalarWhereWithAggregatesInput = {
    AND?: CredentialLookupScalarWhereWithAggregatesInput | CredentialLookupScalarWhereWithAggregatesInput[]
    OR?: CredentialLookupScalarWhereWithAggregatesInput[]
    NOT?: CredentialLookupScalarWhereWithAggregatesInput | CredentialLookupScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"CredentialLookup"> | string
    lookupType?: EnumLookupTypeWithAggregatesFilter<"CredentialLookup"> | $Enums.LookupType
    code?: StringWithAggregatesFilter<"CredentialLookup"> | string
    tenantSchema?: StringWithAggregatesFilter<"CredentialLookup"> | string
    instituteId?: StringWithAggregatesFilter<"CredentialLookup"> | string
    studentId?: StringWithAggregatesFilter<"CredentialLookup"> | string
    enrollmentId?: StringNullableWithAggregatesFilter<"CredentialLookup"> | string | null
    isRevoked?: BoolWithAggregatesFilter<"CredentialLookup"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"CredentialLookup"> | Date | string
  }

  export type AdminUserCreateInput = {
    id?: string
    fullName: string
    email: string
    passwordHash: string
    role?: $Enums.AdminRole
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AdminUserUncheckedCreateInput = {
    id?: string
    fullName: string
    email: string
    passwordHash: string
    role?: $Enums.AdminRole
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AdminUserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    role?: EnumAdminRoleFieldUpdateOperationsInput | $Enums.AdminRole
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AdminUserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    role?: EnumAdminRoleFieldUpdateOperationsInput | $Enums.AdminRole
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AdminUserCreateManyInput = {
    id?: string
    fullName: string
    email: string
    passwordHash: string
    role?: $Enums.AdminRole
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AdminUserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    role?: EnumAdminRoleFieldUpdateOperationsInput | $Enums.AdminRole
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AdminUserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    role?: EnumAdminRoleFieldUpdateOperationsInput | $Enums.AdminRole
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InstituteRequestCreateInput = {
    id?: string
    instituteName: string
    contactPerson: string
    email: string
    phone: string
    address?: string | null
    notes?: string | null
    status?: $Enums.RequestStatus
    reviewedById?: string | null
    reviewedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type InstituteRequestUncheckedCreateInput = {
    id?: string
    instituteName: string
    contactPerson: string
    email: string
    phone: string
    address?: string | null
    notes?: string | null
    status?: $Enums.RequestStatus
    reviewedById?: string | null
    reviewedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type InstituteRequestUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    instituteName?: StringFieldUpdateOperationsInput | string
    contactPerson?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumRequestStatusFieldUpdateOperationsInput | $Enums.RequestStatus
    reviewedById?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InstituteRequestUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    instituteName?: StringFieldUpdateOperationsInput | string
    contactPerson?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumRequestStatusFieldUpdateOperationsInput | $Enums.RequestStatus
    reviewedById?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InstituteRequestCreateManyInput = {
    id?: string
    instituteName: string
    contactPerson: string
    email: string
    phone: string
    address?: string | null
    notes?: string | null
    status?: $Enums.RequestStatus
    reviewedById?: string | null
    reviewedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type InstituteRequestUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    instituteName?: StringFieldUpdateOperationsInput | string
    contactPerson?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumRequestStatusFieldUpdateOperationsInput | $Enums.RequestStatus
    reviewedById?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InstituteRequestUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    instituteName?: StringFieldUpdateOperationsInput | string
    contactPerson?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumRequestStatusFieldUpdateOperationsInput | $Enums.RequestStatus
    reviewedById?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InstituteCreateInput = {
    id?: string
    seqNumber?: number
    name: string
    slug: string
    schemaName: string
    logoUrl?: string | null
    shortDescription?: string | null
    email?: string | null
    phone?: string | null
    address?: string | null
    isPublishedOnWeb?: boolean
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type InstituteUncheckedCreateInput = {
    id?: string
    seqNumber?: number
    name: string
    slug: string
    schemaName: string
    logoUrl?: string | null
    shortDescription?: string | null
    email?: string | null
    phone?: string | null
    address?: string | null
    isPublishedOnWeb?: boolean
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type InstituteUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    schemaName?: StringFieldUpdateOperationsInput | string
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    shortDescription?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    isPublishedOnWeb?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InstituteUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    seqNumber?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    schemaName?: StringFieldUpdateOperationsInput | string
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    shortDescription?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    isPublishedOnWeb?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InstituteCreateManyInput = {
    id?: string
    seqNumber?: number
    name: string
    slug: string
    schemaName: string
    logoUrl?: string | null
    shortDescription?: string | null
    email?: string | null
    phone?: string | null
    address?: string | null
    isPublishedOnWeb?: boolean
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type InstituteUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    schemaName?: StringFieldUpdateOperationsInput | string
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    shortDescription?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    isPublishedOnWeb?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InstituteUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    seqNumber?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    schemaName?: StringFieldUpdateOperationsInput | string
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    shortDescription?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    isPublishedOnWeb?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PricingTemplateCreateInput = {
    id?: string
    name: string
    currency?: string
    perStudentFee: Decimal | DecimalJsLike | number | string
    isInstallment?: boolean
    description?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    installments?: PricingInstallmentCreateNestedManyWithoutTemplateInput
  }

  export type PricingTemplateUncheckedCreateInput = {
    id?: string
    name: string
    currency?: string
    perStudentFee: Decimal | DecimalJsLike | number | string
    isInstallment?: boolean
    description?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    installments?: PricingInstallmentUncheckedCreateNestedManyWithoutTemplateInput
  }

  export type PricingTemplateUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    currency?: StringFieldUpdateOperationsInput | string
    perStudentFee?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    isInstallment?: BoolFieldUpdateOperationsInput | boolean
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    installments?: PricingInstallmentUpdateManyWithoutTemplateNestedInput
  }

  export type PricingTemplateUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    currency?: StringFieldUpdateOperationsInput | string
    perStudentFee?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    isInstallment?: BoolFieldUpdateOperationsInput | boolean
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    installments?: PricingInstallmentUncheckedUpdateManyWithoutTemplateNestedInput
  }

  export type PricingTemplateCreateManyInput = {
    id?: string
    name: string
    currency?: string
    perStudentFee: Decimal | DecimalJsLike | number | string
    isInstallment?: boolean
    description?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PricingTemplateUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    currency?: StringFieldUpdateOperationsInput | string
    perStudentFee?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    isInstallment?: BoolFieldUpdateOperationsInput | boolean
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PricingTemplateUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    currency?: StringFieldUpdateOperationsInput | string
    perStudentFee?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    isInstallment?: BoolFieldUpdateOperationsInput | boolean
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PricingInstallmentCreateInput = {
    id?: string
    monthNumber: number
    amount: Decimal | DecimalJsLike | number | string
    label?: string | null
    template: PricingTemplateCreateNestedOneWithoutInstallmentsInput
  }

  export type PricingInstallmentUncheckedCreateInput = {
    id?: string
    templateId: string
    monthNumber: number
    amount: Decimal | DecimalJsLike | number | string
    label?: string | null
  }

  export type PricingInstallmentUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    monthNumber?: IntFieldUpdateOperationsInput | number
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    label?: NullableStringFieldUpdateOperationsInput | string | null
    template?: PricingTemplateUpdateOneRequiredWithoutInstallmentsNestedInput
  }

  export type PricingInstallmentUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    templateId?: StringFieldUpdateOperationsInput | string
    monthNumber?: IntFieldUpdateOperationsInput | number
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    label?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type PricingInstallmentCreateManyInput = {
    id?: string
    templateId: string
    monthNumber: number
    amount: Decimal | DecimalJsLike | number | string
    label?: string | null
  }

  export type PricingInstallmentUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    monthNumber?: IntFieldUpdateOperationsInput | number
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    label?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type PricingInstallmentUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    templateId?: StringFieldUpdateOperationsInput | string
    monthNumber?: IntFieldUpdateOperationsInput | number
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    label?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type GradingScaleCreateInput = {
    id?: string
    name: string
    isDefault?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    rules?: GradingRuleCreateNestedManyWithoutScaleInput
  }

  export type GradingScaleUncheckedCreateInput = {
    id?: string
    name: string
    isDefault?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    rules?: GradingRuleUncheckedCreateNestedManyWithoutScaleInput
  }

  export type GradingScaleUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    isDefault?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    rules?: GradingRuleUpdateManyWithoutScaleNestedInput
  }

  export type GradingScaleUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    isDefault?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    rules?: GradingRuleUncheckedUpdateManyWithoutScaleNestedInput
  }

  export type GradingScaleCreateManyInput = {
    id?: string
    name: string
    isDefault?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type GradingScaleUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    isDefault?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GradingScaleUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    isDefault?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GradingRuleCreateInput = {
    id?: string
    grade: string
    minMark: number
    maxMark: number
    isPass?: boolean
    sortOrder?: number
    scale: GradingScaleCreateNestedOneWithoutRulesInput
  }

  export type GradingRuleUncheckedCreateInput = {
    id?: string
    scaleId: string
    grade: string
    minMark: number
    maxMark: number
    isPass?: boolean
    sortOrder?: number
  }

  export type GradingRuleUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    grade?: StringFieldUpdateOperationsInput | string
    minMark?: IntFieldUpdateOperationsInput | number
    maxMark?: IntFieldUpdateOperationsInput | number
    isPass?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    scale?: GradingScaleUpdateOneRequiredWithoutRulesNestedInput
  }

  export type GradingRuleUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    scaleId?: StringFieldUpdateOperationsInput | string
    grade?: StringFieldUpdateOperationsInput | string
    minMark?: IntFieldUpdateOperationsInput | number
    maxMark?: IntFieldUpdateOperationsInput | number
    isPass?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
  }

  export type GradingRuleCreateManyInput = {
    id?: string
    scaleId: string
    grade: string
    minMark: number
    maxMark: number
    isPass?: boolean
    sortOrder?: number
  }

  export type GradingRuleUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    grade?: StringFieldUpdateOperationsInput | string
    minMark?: IntFieldUpdateOperationsInput | number
    maxMark?: IntFieldUpdateOperationsInput | number
    isPass?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
  }

  export type GradingRuleUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    scaleId?: StringFieldUpdateOperationsInput | string
    grade?: StringFieldUpdateOperationsInput | string
    minMark?: IntFieldUpdateOperationsInput | number
    maxMark?: IntFieldUpdateOperationsInput | number
    isPass?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
  }

  export type CredentialLookupCreateInput = {
    id?: string
    lookupType: $Enums.LookupType
    code: string
    tenantSchema: string
    instituteId: string
    studentId: string
    enrollmentId?: string | null
    isRevoked?: boolean
    createdAt?: Date | string
  }

  export type CredentialLookupUncheckedCreateInput = {
    id?: string
    lookupType: $Enums.LookupType
    code: string
    tenantSchema: string
    instituteId: string
    studentId: string
    enrollmentId?: string | null
    isRevoked?: boolean
    createdAt?: Date | string
  }

  export type CredentialLookupUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    lookupType?: EnumLookupTypeFieldUpdateOperationsInput | $Enums.LookupType
    code?: StringFieldUpdateOperationsInput | string
    tenantSchema?: StringFieldUpdateOperationsInput | string
    instituteId?: StringFieldUpdateOperationsInput | string
    studentId?: StringFieldUpdateOperationsInput | string
    enrollmentId?: NullableStringFieldUpdateOperationsInput | string | null
    isRevoked?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CredentialLookupUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    lookupType?: EnumLookupTypeFieldUpdateOperationsInput | $Enums.LookupType
    code?: StringFieldUpdateOperationsInput | string
    tenantSchema?: StringFieldUpdateOperationsInput | string
    instituteId?: StringFieldUpdateOperationsInput | string
    studentId?: StringFieldUpdateOperationsInput | string
    enrollmentId?: NullableStringFieldUpdateOperationsInput | string | null
    isRevoked?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CredentialLookupCreateManyInput = {
    id?: string
    lookupType: $Enums.LookupType
    code: string
    tenantSchema: string
    instituteId: string
    studentId: string
    enrollmentId?: string | null
    isRevoked?: boolean
    createdAt?: Date | string
  }

  export type CredentialLookupUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    lookupType?: EnumLookupTypeFieldUpdateOperationsInput | $Enums.LookupType
    code?: StringFieldUpdateOperationsInput | string
    tenantSchema?: StringFieldUpdateOperationsInput | string
    instituteId?: StringFieldUpdateOperationsInput | string
    studentId?: StringFieldUpdateOperationsInput | string
    enrollmentId?: NullableStringFieldUpdateOperationsInput | string | null
    isRevoked?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CredentialLookupUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    lookupType?: EnumLookupTypeFieldUpdateOperationsInput | $Enums.LookupType
    code?: StringFieldUpdateOperationsInput | string
    tenantSchema?: StringFieldUpdateOperationsInput | string
    instituteId?: StringFieldUpdateOperationsInput | string
    studentId?: StringFieldUpdateOperationsInput | string
    enrollmentId?: NullableStringFieldUpdateOperationsInput | string | null
    isRevoked?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type EnumAdminRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.AdminRole | EnumAdminRoleFieldRefInput<$PrismaModel>
    in?: $Enums.AdminRole[] | ListEnumAdminRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.AdminRole[] | ListEnumAdminRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumAdminRoleFilter<$PrismaModel> | $Enums.AdminRole
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type AdminUserCountOrderByAggregateInput = {
    id?: SortOrder
    fullName?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    role?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AdminUserMaxOrderByAggregateInput = {
    id?: SortOrder
    fullName?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    role?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AdminUserMinOrderByAggregateInput = {
    id?: SortOrder
    fullName?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    role?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type EnumAdminRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AdminRole | EnumAdminRoleFieldRefInput<$PrismaModel>
    in?: $Enums.AdminRole[] | ListEnumAdminRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.AdminRole[] | ListEnumAdminRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumAdminRoleWithAggregatesFilter<$PrismaModel> | $Enums.AdminRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAdminRoleFilter<$PrismaModel>
    _max?: NestedEnumAdminRoleFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type EnumRequestStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.RequestStatus | EnumRequestStatusFieldRefInput<$PrismaModel>
    in?: $Enums.RequestStatus[] | ListEnumRequestStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.RequestStatus[] | ListEnumRequestStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumRequestStatusFilter<$PrismaModel> | $Enums.RequestStatus
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type InstituteRequestCountOrderByAggregateInput = {
    id?: SortOrder
    instituteName?: SortOrder
    contactPerson?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    address?: SortOrder
    notes?: SortOrder
    status?: SortOrder
    reviewedById?: SortOrder
    reviewedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type InstituteRequestMaxOrderByAggregateInput = {
    id?: SortOrder
    instituteName?: SortOrder
    contactPerson?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    address?: SortOrder
    notes?: SortOrder
    status?: SortOrder
    reviewedById?: SortOrder
    reviewedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type InstituteRequestMinOrderByAggregateInput = {
    id?: SortOrder
    instituteName?: SortOrder
    contactPerson?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    address?: SortOrder
    notes?: SortOrder
    status?: SortOrder
    reviewedById?: SortOrder
    reviewedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type EnumRequestStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RequestStatus | EnumRequestStatusFieldRefInput<$PrismaModel>
    in?: $Enums.RequestStatus[] | ListEnumRequestStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.RequestStatus[] | ListEnumRequestStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumRequestStatusWithAggregatesFilter<$PrismaModel> | $Enums.RequestStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRequestStatusFilter<$PrismaModel>
    _max?: NestedEnumRequestStatusFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type InstituteCountOrderByAggregateInput = {
    id?: SortOrder
    seqNumber?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    schemaName?: SortOrder
    logoUrl?: SortOrder
    shortDescription?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    address?: SortOrder
    isPublishedOnWeb?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type InstituteAvgOrderByAggregateInput = {
    seqNumber?: SortOrder
  }

  export type InstituteMaxOrderByAggregateInput = {
    id?: SortOrder
    seqNumber?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    schemaName?: SortOrder
    logoUrl?: SortOrder
    shortDescription?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    address?: SortOrder
    isPublishedOnWeb?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type InstituteMinOrderByAggregateInput = {
    id?: SortOrder
    seqNumber?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    schemaName?: SortOrder
    logoUrl?: SortOrder
    shortDescription?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    address?: SortOrder
    isPublishedOnWeb?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type InstituteSumOrderByAggregateInput = {
    seqNumber?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type DecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type PricingInstallmentListRelationFilter = {
    every?: PricingInstallmentWhereInput
    some?: PricingInstallmentWhereInput
    none?: PricingInstallmentWhereInput
  }

  export type PricingInstallmentOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PricingTemplateCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    currency?: SortOrder
    perStudentFee?: SortOrder
    isInstallment?: SortOrder
    description?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PricingTemplateAvgOrderByAggregateInput = {
    perStudentFee?: SortOrder
  }

  export type PricingTemplateMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    currency?: SortOrder
    perStudentFee?: SortOrder
    isInstallment?: SortOrder
    description?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PricingTemplateMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    currency?: SortOrder
    perStudentFee?: SortOrder
    isInstallment?: SortOrder
    description?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PricingTemplateSumOrderByAggregateInput = {
    perStudentFee?: SortOrder
  }

  export type DecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type PricingTemplateScalarRelationFilter = {
    is?: PricingTemplateWhereInput
    isNot?: PricingTemplateWhereInput
  }

  export type PricingInstallmentTemplateIdMonthNumberCompoundUniqueInput = {
    templateId: string
    monthNumber: number
  }

  export type PricingInstallmentCountOrderByAggregateInput = {
    id?: SortOrder
    templateId?: SortOrder
    monthNumber?: SortOrder
    amount?: SortOrder
    label?: SortOrder
  }

  export type PricingInstallmentAvgOrderByAggregateInput = {
    monthNumber?: SortOrder
    amount?: SortOrder
  }

  export type PricingInstallmentMaxOrderByAggregateInput = {
    id?: SortOrder
    templateId?: SortOrder
    monthNumber?: SortOrder
    amount?: SortOrder
    label?: SortOrder
  }

  export type PricingInstallmentMinOrderByAggregateInput = {
    id?: SortOrder
    templateId?: SortOrder
    monthNumber?: SortOrder
    amount?: SortOrder
    label?: SortOrder
  }

  export type PricingInstallmentSumOrderByAggregateInput = {
    monthNumber?: SortOrder
    amount?: SortOrder
  }

  export type GradingRuleListRelationFilter = {
    every?: GradingRuleWhereInput
    some?: GradingRuleWhereInput
    none?: GradingRuleWhereInput
  }

  export type GradingRuleOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type GradingScaleCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    isDefault?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type GradingScaleMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    isDefault?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type GradingScaleMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    isDefault?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type GradingScaleScalarRelationFilter = {
    is?: GradingScaleWhereInput
    isNot?: GradingScaleWhereInput
  }

  export type GradingRuleCountOrderByAggregateInput = {
    id?: SortOrder
    scaleId?: SortOrder
    grade?: SortOrder
    minMark?: SortOrder
    maxMark?: SortOrder
    isPass?: SortOrder
    sortOrder?: SortOrder
  }

  export type GradingRuleAvgOrderByAggregateInput = {
    minMark?: SortOrder
    maxMark?: SortOrder
    sortOrder?: SortOrder
  }

  export type GradingRuleMaxOrderByAggregateInput = {
    id?: SortOrder
    scaleId?: SortOrder
    grade?: SortOrder
    minMark?: SortOrder
    maxMark?: SortOrder
    isPass?: SortOrder
    sortOrder?: SortOrder
  }

  export type GradingRuleMinOrderByAggregateInput = {
    id?: SortOrder
    scaleId?: SortOrder
    grade?: SortOrder
    minMark?: SortOrder
    maxMark?: SortOrder
    isPass?: SortOrder
    sortOrder?: SortOrder
  }

  export type GradingRuleSumOrderByAggregateInput = {
    minMark?: SortOrder
    maxMark?: SortOrder
    sortOrder?: SortOrder
  }

  export type EnumLookupTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.LookupType | EnumLookupTypeFieldRefInput<$PrismaModel>
    in?: $Enums.LookupType[] | ListEnumLookupTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.LookupType[] | ListEnumLookupTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumLookupTypeFilter<$PrismaModel> | $Enums.LookupType
  }

  export type CredentialLookupCountOrderByAggregateInput = {
    id?: SortOrder
    lookupType?: SortOrder
    code?: SortOrder
    tenantSchema?: SortOrder
    instituteId?: SortOrder
    studentId?: SortOrder
    enrollmentId?: SortOrder
    isRevoked?: SortOrder
    createdAt?: SortOrder
  }

  export type CredentialLookupMaxOrderByAggregateInput = {
    id?: SortOrder
    lookupType?: SortOrder
    code?: SortOrder
    tenantSchema?: SortOrder
    instituteId?: SortOrder
    studentId?: SortOrder
    enrollmentId?: SortOrder
    isRevoked?: SortOrder
    createdAt?: SortOrder
  }

  export type CredentialLookupMinOrderByAggregateInput = {
    id?: SortOrder
    lookupType?: SortOrder
    code?: SortOrder
    tenantSchema?: SortOrder
    instituteId?: SortOrder
    studentId?: SortOrder
    enrollmentId?: SortOrder
    isRevoked?: SortOrder
    createdAt?: SortOrder
  }

  export type EnumLookupTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.LookupType | EnumLookupTypeFieldRefInput<$PrismaModel>
    in?: $Enums.LookupType[] | ListEnumLookupTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.LookupType[] | ListEnumLookupTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumLookupTypeWithAggregatesFilter<$PrismaModel> | $Enums.LookupType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumLookupTypeFilter<$PrismaModel>
    _max?: NestedEnumLookupTypeFilter<$PrismaModel>
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type EnumAdminRoleFieldUpdateOperationsInput = {
    set?: $Enums.AdminRole
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type EnumRequestStatusFieldUpdateOperationsInput = {
    set?: $Enums.RequestStatus
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type PricingInstallmentCreateNestedManyWithoutTemplateInput = {
    create?: XOR<PricingInstallmentCreateWithoutTemplateInput, PricingInstallmentUncheckedCreateWithoutTemplateInput> | PricingInstallmentCreateWithoutTemplateInput[] | PricingInstallmentUncheckedCreateWithoutTemplateInput[]
    connectOrCreate?: PricingInstallmentCreateOrConnectWithoutTemplateInput | PricingInstallmentCreateOrConnectWithoutTemplateInput[]
    createMany?: PricingInstallmentCreateManyTemplateInputEnvelope
    connect?: PricingInstallmentWhereUniqueInput | PricingInstallmentWhereUniqueInput[]
  }

  export type PricingInstallmentUncheckedCreateNestedManyWithoutTemplateInput = {
    create?: XOR<PricingInstallmentCreateWithoutTemplateInput, PricingInstallmentUncheckedCreateWithoutTemplateInput> | PricingInstallmentCreateWithoutTemplateInput[] | PricingInstallmentUncheckedCreateWithoutTemplateInput[]
    connectOrCreate?: PricingInstallmentCreateOrConnectWithoutTemplateInput | PricingInstallmentCreateOrConnectWithoutTemplateInput[]
    createMany?: PricingInstallmentCreateManyTemplateInputEnvelope
    connect?: PricingInstallmentWhereUniqueInput | PricingInstallmentWhereUniqueInput[]
  }

  export type DecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type PricingInstallmentUpdateManyWithoutTemplateNestedInput = {
    create?: XOR<PricingInstallmentCreateWithoutTemplateInput, PricingInstallmentUncheckedCreateWithoutTemplateInput> | PricingInstallmentCreateWithoutTemplateInput[] | PricingInstallmentUncheckedCreateWithoutTemplateInput[]
    connectOrCreate?: PricingInstallmentCreateOrConnectWithoutTemplateInput | PricingInstallmentCreateOrConnectWithoutTemplateInput[]
    upsert?: PricingInstallmentUpsertWithWhereUniqueWithoutTemplateInput | PricingInstallmentUpsertWithWhereUniqueWithoutTemplateInput[]
    createMany?: PricingInstallmentCreateManyTemplateInputEnvelope
    set?: PricingInstallmentWhereUniqueInput | PricingInstallmentWhereUniqueInput[]
    disconnect?: PricingInstallmentWhereUniqueInput | PricingInstallmentWhereUniqueInput[]
    delete?: PricingInstallmentWhereUniqueInput | PricingInstallmentWhereUniqueInput[]
    connect?: PricingInstallmentWhereUniqueInput | PricingInstallmentWhereUniqueInput[]
    update?: PricingInstallmentUpdateWithWhereUniqueWithoutTemplateInput | PricingInstallmentUpdateWithWhereUniqueWithoutTemplateInput[]
    updateMany?: PricingInstallmentUpdateManyWithWhereWithoutTemplateInput | PricingInstallmentUpdateManyWithWhereWithoutTemplateInput[]
    deleteMany?: PricingInstallmentScalarWhereInput | PricingInstallmentScalarWhereInput[]
  }

  export type PricingInstallmentUncheckedUpdateManyWithoutTemplateNestedInput = {
    create?: XOR<PricingInstallmentCreateWithoutTemplateInput, PricingInstallmentUncheckedCreateWithoutTemplateInput> | PricingInstallmentCreateWithoutTemplateInput[] | PricingInstallmentUncheckedCreateWithoutTemplateInput[]
    connectOrCreate?: PricingInstallmentCreateOrConnectWithoutTemplateInput | PricingInstallmentCreateOrConnectWithoutTemplateInput[]
    upsert?: PricingInstallmentUpsertWithWhereUniqueWithoutTemplateInput | PricingInstallmentUpsertWithWhereUniqueWithoutTemplateInput[]
    createMany?: PricingInstallmentCreateManyTemplateInputEnvelope
    set?: PricingInstallmentWhereUniqueInput | PricingInstallmentWhereUniqueInput[]
    disconnect?: PricingInstallmentWhereUniqueInput | PricingInstallmentWhereUniqueInput[]
    delete?: PricingInstallmentWhereUniqueInput | PricingInstallmentWhereUniqueInput[]
    connect?: PricingInstallmentWhereUniqueInput | PricingInstallmentWhereUniqueInput[]
    update?: PricingInstallmentUpdateWithWhereUniqueWithoutTemplateInput | PricingInstallmentUpdateWithWhereUniqueWithoutTemplateInput[]
    updateMany?: PricingInstallmentUpdateManyWithWhereWithoutTemplateInput | PricingInstallmentUpdateManyWithWhereWithoutTemplateInput[]
    deleteMany?: PricingInstallmentScalarWhereInput | PricingInstallmentScalarWhereInput[]
  }

  export type PricingTemplateCreateNestedOneWithoutInstallmentsInput = {
    create?: XOR<PricingTemplateCreateWithoutInstallmentsInput, PricingTemplateUncheckedCreateWithoutInstallmentsInput>
    connectOrCreate?: PricingTemplateCreateOrConnectWithoutInstallmentsInput
    connect?: PricingTemplateWhereUniqueInput
  }

  export type PricingTemplateUpdateOneRequiredWithoutInstallmentsNestedInput = {
    create?: XOR<PricingTemplateCreateWithoutInstallmentsInput, PricingTemplateUncheckedCreateWithoutInstallmentsInput>
    connectOrCreate?: PricingTemplateCreateOrConnectWithoutInstallmentsInput
    upsert?: PricingTemplateUpsertWithoutInstallmentsInput
    connect?: PricingTemplateWhereUniqueInput
    update?: XOR<XOR<PricingTemplateUpdateToOneWithWhereWithoutInstallmentsInput, PricingTemplateUpdateWithoutInstallmentsInput>, PricingTemplateUncheckedUpdateWithoutInstallmentsInput>
  }

  export type GradingRuleCreateNestedManyWithoutScaleInput = {
    create?: XOR<GradingRuleCreateWithoutScaleInput, GradingRuleUncheckedCreateWithoutScaleInput> | GradingRuleCreateWithoutScaleInput[] | GradingRuleUncheckedCreateWithoutScaleInput[]
    connectOrCreate?: GradingRuleCreateOrConnectWithoutScaleInput | GradingRuleCreateOrConnectWithoutScaleInput[]
    createMany?: GradingRuleCreateManyScaleInputEnvelope
    connect?: GradingRuleWhereUniqueInput | GradingRuleWhereUniqueInput[]
  }

  export type GradingRuleUncheckedCreateNestedManyWithoutScaleInput = {
    create?: XOR<GradingRuleCreateWithoutScaleInput, GradingRuleUncheckedCreateWithoutScaleInput> | GradingRuleCreateWithoutScaleInput[] | GradingRuleUncheckedCreateWithoutScaleInput[]
    connectOrCreate?: GradingRuleCreateOrConnectWithoutScaleInput | GradingRuleCreateOrConnectWithoutScaleInput[]
    createMany?: GradingRuleCreateManyScaleInputEnvelope
    connect?: GradingRuleWhereUniqueInput | GradingRuleWhereUniqueInput[]
  }

  export type GradingRuleUpdateManyWithoutScaleNestedInput = {
    create?: XOR<GradingRuleCreateWithoutScaleInput, GradingRuleUncheckedCreateWithoutScaleInput> | GradingRuleCreateWithoutScaleInput[] | GradingRuleUncheckedCreateWithoutScaleInput[]
    connectOrCreate?: GradingRuleCreateOrConnectWithoutScaleInput | GradingRuleCreateOrConnectWithoutScaleInput[]
    upsert?: GradingRuleUpsertWithWhereUniqueWithoutScaleInput | GradingRuleUpsertWithWhereUniqueWithoutScaleInput[]
    createMany?: GradingRuleCreateManyScaleInputEnvelope
    set?: GradingRuleWhereUniqueInput | GradingRuleWhereUniqueInput[]
    disconnect?: GradingRuleWhereUniqueInput | GradingRuleWhereUniqueInput[]
    delete?: GradingRuleWhereUniqueInput | GradingRuleWhereUniqueInput[]
    connect?: GradingRuleWhereUniqueInput | GradingRuleWhereUniqueInput[]
    update?: GradingRuleUpdateWithWhereUniqueWithoutScaleInput | GradingRuleUpdateWithWhereUniqueWithoutScaleInput[]
    updateMany?: GradingRuleUpdateManyWithWhereWithoutScaleInput | GradingRuleUpdateManyWithWhereWithoutScaleInput[]
    deleteMany?: GradingRuleScalarWhereInput | GradingRuleScalarWhereInput[]
  }

  export type GradingRuleUncheckedUpdateManyWithoutScaleNestedInput = {
    create?: XOR<GradingRuleCreateWithoutScaleInput, GradingRuleUncheckedCreateWithoutScaleInput> | GradingRuleCreateWithoutScaleInput[] | GradingRuleUncheckedCreateWithoutScaleInput[]
    connectOrCreate?: GradingRuleCreateOrConnectWithoutScaleInput | GradingRuleCreateOrConnectWithoutScaleInput[]
    upsert?: GradingRuleUpsertWithWhereUniqueWithoutScaleInput | GradingRuleUpsertWithWhereUniqueWithoutScaleInput[]
    createMany?: GradingRuleCreateManyScaleInputEnvelope
    set?: GradingRuleWhereUniqueInput | GradingRuleWhereUniqueInput[]
    disconnect?: GradingRuleWhereUniqueInput | GradingRuleWhereUniqueInput[]
    delete?: GradingRuleWhereUniqueInput | GradingRuleWhereUniqueInput[]
    connect?: GradingRuleWhereUniqueInput | GradingRuleWhereUniqueInput[]
    update?: GradingRuleUpdateWithWhereUniqueWithoutScaleInput | GradingRuleUpdateWithWhereUniqueWithoutScaleInput[]
    updateMany?: GradingRuleUpdateManyWithWhereWithoutScaleInput | GradingRuleUpdateManyWithWhereWithoutScaleInput[]
    deleteMany?: GradingRuleScalarWhereInput | GradingRuleScalarWhereInput[]
  }

  export type GradingScaleCreateNestedOneWithoutRulesInput = {
    create?: XOR<GradingScaleCreateWithoutRulesInput, GradingScaleUncheckedCreateWithoutRulesInput>
    connectOrCreate?: GradingScaleCreateOrConnectWithoutRulesInput
    connect?: GradingScaleWhereUniqueInput
  }

  export type GradingScaleUpdateOneRequiredWithoutRulesNestedInput = {
    create?: XOR<GradingScaleCreateWithoutRulesInput, GradingScaleUncheckedCreateWithoutRulesInput>
    connectOrCreate?: GradingScaleCreateOrConnectWithoutRulesInput
    upsert?: GradingScaleUpsertWithoutRulesInput
    connect?: GradingScaleWhereUniqueInput
    update?: XOR<XOR<GradingScaleUpdateToOneWithWhereWithoutRulesInput, GradingScaleUpdateWithoutRulesInput>, GradingScaleUncheckedUpdateWithoutRulesInput>
  }

  export type EnumLookupTypeFieldUpdateOperationsInput = {
    set?: $Enums.LookupType
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedEnumAdminRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.AdminRole | EnumAdminRoleFieldRefInput<$PrismaModel>
    in?: $Enums.AdminRole[] | ListEnumAdminRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.AdminRole[] | ListEnumAdminRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumAdminRoleFilter<$PrismaModel> | $Enums.AdminRole
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedEnumAdminRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AdminRole | EnumAdminRoleFieldRefInput<$PrismaModel>
    in?: $Enums.AdminRole[] | ListEnumAdminRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.AdminRole[] | ListEnumAdminRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumAdminRoleWithAggregatesFilter<$PrismaModel> | $Enums.AdminRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAdminRoleFilter<$PrismaModel>
    _max?: NestedEnumAdminRoleFilter<$PrismaModel>
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedEnumRequestStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.RequestStatus | EnumRequestStatusFieldRefInput<$PrismaModel>
    in?: $Enums.RequestStatus[] | ListEnumRequestStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.RequestStatus[] | ListEnumRequestStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumRequestStatusFilter<$PrismaModel> | $Enums.RequestStatus
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedEnumRequestStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RequestStatus | EnumRequestStatusFieldRefInput<$PrismaModel>
    in?: $Enums.RequestStatus[] | ListEnumRequestStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.RequestStatus[] | ListEnumRequestStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumRequestStatusWithAggregatesFilter<$PrismaModel> | $Enums.RequestStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRequestStatusFilter<$PrismaModel>
    _max?: NestedEnumRequestStatusFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedDecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type NestedDecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type NestedEnumLookupTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.LookupType | EnumLookupTypeFieldRefInput<$PrismaModel>
    in?: $Enums.LookupType[] | ListEnumLookupTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.LookupType[] | ListEnumLookupTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumLookupTypeFilter<$PrismaModel> | $Enums.LookupType
  }

  export type NestedEnumLookupTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.LookupType | EnumLookupTypeFieldRefInput<$PrismaModel>
    in?: $Enums.LookupType[] | ListEnumLookupTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.LookupType[] | ListEnumLookupTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumLookupTypeWithAggregatesFilter<$PrismaModel> | $Enums.LookupType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumLookupTypeFilter<$PrismaModel>
    _max?: NestedEnumLookupTypeFilter<$PrismaModel>
  }

  export type PricingInstallmentCreateWithoutTemplateInput = {
    id?: string
    monthNumber: number
    amount: Decimal | DecimalJsLike | number | string
    label?: string | null
  }

  export type PricingInstallmentUncheckedCreateWithoutTemplateInput = {
    id?: string
    monthNumber: number
    amount: Decimal | DecimalJsLike | number | string
    label?: string | null
  }

  export type PricingInstallmentCreateOrConnectWithoutTemplateInput = {
    where: PricingInstallmentWhereUniqueInput
    create: XOR<PricingInstallmentCreateWithoutTemplateInput, PricingInstallmentUncheckedCreateWithoutTemplateInput>
  }

  export type PricingInstallmentCreateManyTemplateInputEnvelope = {
    data: PricingInstallmentCreateManyTemplateInput | PricingInstallmentCreateManyTemplateInput[]
    skipDuplicates?: boolean
  }

  export type PricingInstallmentUpsertWithWhereUniqueWithoutTemplateInput = {
    where: PricingInstallmentWhereUniqueInput
    update: XOR<PricingInstallmentUpdateWithoutTemplateInput, PricingInstallmentUncheckedUpdateWithoutTemplateInput>
    create: XOR<PricingInstallmentCreateWithoutTemplateInput, PricingInstallmentUncheckedCreateWithoutTemplateInput>
  }

  export type PricingInstallmentUpdateWithWhereUniqueWithoutTemplateInput = {
    where: PricingInstallmentWhereUniqueInput
    data: XOR<PricingInstallmentUpdateWithoutTemplateInput, PricingInstallmentUncheckedUpdateWithoutTemplateInput>
  }

  export type PricingInstallmentUpdateManyWithWhereWithoutTemplateInput = {
    where: PricingInstallmentScalarWhereInput
    data: XOR<PricingInstallmentUpdateManyMutationInput, PricingInstallmentUncheckedUpdateManyWithoutTemplateInput>
  }

  export type PricingInstallmentScalarWhereInput = {
    AND?: PricingInstallmentScalarWhereInput | PricingInstallmentScalarWhereInput[]
    OR?: PricingInstallmentScalarWhereInput[]
    NOT?: PricingInstallmentScalarWhereInput | PricingInstallmentScalarWhereInput[]
    id?: StringFilter<"PricingInstallment"> | string
    templateId?: StringFilter<"PricingInstallment"> | string
    monthNumber?: IntFilter<"PricingInstallment"> | number
    amount?: DecimalFilter<"PricingInstallment"> | Decimal | DecimalJsLike | number | string
    label?: StringNullableFilter<"PricingInstallment"> | string | null
  }

  export type PricingTemplateCreateWithoutInstallmentsInput = {
    id?: string
    name: string
    currency?: string
    perStudentFee: Decimal | DecimalJsLike | number | string
    isInstallment?: boolean
    description?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PricingTemplateUncheckedCreateWithoutInstallmentsInput = {
    id?: string
    name: string
    currency?: string
    perStudentFee: Decimal | DecimalJsLike | number | string
    isInstallment?: boolean
    description?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PricingTemplateCreateOrConnectWithoutInstallmentsInput = {
    where: PricingTemplateWhereUniqueInput
    create: XOR<PricingTemplateCreateWithoutInstallmentsInput, PricingTemplateUncheckedCreateWithoutInstallmentsInput>
  }

  export type PricingTemplateUpsertWithoutInstallmentsInput = {
    update: XOR<PricingTemplateUpdateWithoutInstallmentsInput, PricingTemplateUncheckedUpdateWithoutInstallmentsInput>
    create: XOR<PricingTemplateCreateWithoutInstallmentsInput, PricingTemplateUncheckedCreateWithoutInstallmentsInput>
    where?: PricingTemplateWhereInput
  }

  export type PricingTemplateUpdateToOneWithWhereWithoutInstallmentsInput = {
    where?: PricingTemplateWhereInput
    data: XOR<PricingTemplateUpdateWithoutInstallmentsInput, PricingTemplateUncheckedUpdateWithoutInstallmentsInput>
  }

  export type PricingTemplateUpdateWithoutInstallmentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    currency?: StringFieldUpdateOperationsInput | string
    perStudentFee?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    isInstallment?: BoolFieldUpdateOperationsInput | boolean
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PricingTemplateUncheckedUpdateWithoutInstallmentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    currency?: StringFieldUpdateOperationsInput | string
    perStudentFee?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    isInstallment?: BoolFieldUpdateOperationsInput | boolean
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GradingRuleCreateWithoutScaleInput = {
    id?: string
    grade: string
    minMark: number
    maxMark: number
    isPass?: boolean
    sortOrder?: number
  }

  export type GradingRuleUncheckedCreateWithoutScaleInput = {
    id?: string
    grade: string
    minMark: number
    maxMark: number
    isPass?: boolean
    sortOrder?: number
  }

  export type GradingRuleCreateOrConnectWithoutScaleInput = {
    where: GradingRuleWhereUniqueInput
    create: XOR<GradingRuleCreateWithoutScaleInput, GradingRuleUncheckedCreateWithoutScaleInput>
  }

  export type GradingRuleCreateManyScaleInputEnvelope = {
    data: GradingRuleCreateManyScaleInput | GradingRuleCreateManyScaleInput[]
    skipDuplicates?: boolean
  }

  export type GradingRuleUpsertWithWhereUniqueWithoutScaleInput = {
    where: GradingRuleWhereUniqueInput
    update: XOR<GradingRuleUpdateWithoutScaleInput, GradingRuleUncheckedUpdateWithoutScaleInput>
    create: XOR<GradingRuleCreateWithoutScaleInput, GradingRuleUncheckedCreateWithoutScaleInput>
  }

  export type GradingRuleUpdateWithWhereUniqueWithoutScaleInput = {
    where: GradingRuleWhereUniqueInput
    data: XOR<GradingRuleUpdateWithoutScaleInput, GradingRuleUncheckedUpdateWithoutScaleInput>
  }

  export type GradingRuleUpdateManyWithWhereWithoutScaleInput = {
    where: GradingRuleScalarWhereInput
    data: XOR<GradingRuleUpdateManyMutationInput, GradingRuleUncheckedUpdateManyWithoutScaleInput>
  }

  export type GradingRuleScalarWhereInput = {
    AND?: GradingRuleScalarWhereInput | GradingRuleScalarWhereInput[]
    OR?: GradingRuleScalarWhereInput[]
    NOT?: GradingRuleScalarWhereInput | GradingRuleScalarWhereInput[]
    id?: StringFilter<"GradingRule"> | string
    scaleId?: StringFilter<"GradingRule"> | string
    grade?: StringFilter<"GradingRule"> | string
    minMark?: IntFilter<"GradingRule"> | number
    maxMark?: IntFilter<"GradingRule"> | number
    isPass?: BoolFilter<"GradingRule"> | boolean
    sortOrder?: IntFilter<"GradingRule"> | number
  }

  export type GradingScaleCreateWithoutRulesInput = {
    id?: string
    name: string
    isDefault?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type GradingScaleUncheckedCreateWithoutRulesInput = {
    id?: string
    name: string
    isDefault?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type GradingScaleCreateOrConnectWithoutRulesInput = {
    where: GradingScaleWhereUniqueInput
    create: XOR<GradingScaleCreateWithoutRulesInput, GradingScaleUncheckedCreateWithoutRulesInput>
  }

  export type GradingScaleUpsertWithoutRulesInput = {
    update: XOR<GradingScaleUpdateWithoutRulesInput, GradingScaleUncheckedUpdateWithoutRulesInput>
    create: XOR<GradingScaleCreateWithoutRulesInput, GradingScaleUncheckedCreateWithoutRulesInput>
    where?: GradingScaleWhereInput
  }

  export type GradingScaleUpdateToOneWithWhereWithoutRulesInput = {
    where?: GradingScaleWhereInput
    data: XOR<GradingScaleUpdateWithoutRulesInput, GradingScaleUncheckedUpdateWithoutRulesInput>
  }

  export type GradingScaleUpdateWithoutRulesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    isDefault?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GradingScaleUncheckedUpdateWithoutRulesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    isDefault?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PricingInstallmentCreateManyTemplateInput = {
    id?: string
    monthNumber: number
    amount: Decimal | DecimalJsLike | number | string
    label?: string | null
  }

  export type PricingInstallmentUpdateWithoutTemplateInput = {
    id?: StringFieldUpdateOperationsInput | string
    monthNumber?: IntFieldUpdateOperationsInput | number
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    label?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type PricingInstallmentUncheckedUpdateWithoutTemplateInput = {
    id?: StringFieldUpdateOperationsInput | string
    monthNumber?: IntFieldUpdateOperationsInput | number
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    label?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type PricingInstallmentUncheckedUpdateManyWithoutTemplateInput = {
    id?: StringFieldUpdateOperationsInput | string
    monthNumber?: IntFieldUpdateOperationsInput | number
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    label?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type GradingRuleCreateManyScaleInput = {
    id?: string
    grade: string
    minMark: number
    maxMark: number
    isPass?: boolean
    sortOrder?: number
  }

  export type GradingRuleUpdateWithoutScaleInput = {
    id?: StringFieldUpdateOperationsInput | string
    grade?: StringFieldUpdateOperationsInput | string
    minMark?: IntFieldUpdateOperationsInput | number
    maxMark?: IntFieldUpdateOperationsInput | number
    isPass?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
  }

  export type GradingRuleUncheckedUpdateWithoutScaleInput = {
    id?: StringFieldUpdateOperationsInput | string
    grade?: StringFieldUpdateOperationsInput | string
    minMark?: IntFieldUpdateOperationsInput | number
    maxMark?: IntFieldUpdateOperationsInput | number
    isPass?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
  }

  export type GradingRuleUncheckedUpdateManyWithoutScaleInput = {
    id?: StringFieldUpdateOperationsInput | string
    grade?: StringFieldUpdateOperationsInput | string
    minMark?: IntFieldUpdateOperationsInput | number
    maxMark?: IntFieldUpdateOperationsInput | number
    isPass?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}