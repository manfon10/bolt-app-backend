export enum StationEventType {
  CONNECTED = "station.connected",
  DISCONNECTED = "station.disconnected",
  BATTERY_INSERTED = "station.battery.inserted",
  BATTERY_REMOVED = "station.battery.removed",
  STATUS_CHANGED = "station.status.changed",
  BATTERY_LEVEL_CHANGED = "station.battery.level.changed",
}

export enum StationEventType {
  AC = "AC", // Informe de estado de todas las ranuras
  AE = "AE", // Informe de información extendida de todas las ranuras
  CQ = "CQ", // Informe de estado de ranura única
  SQ = "SQ", // Consulta de información del dispositivo secundario
  CN = "CN", // Informe de información del dispositivo
  RS = "RS", // Informe de devolución de bloqueo de banco de energía
  BW = "BW", // Comando de autopréstamo de bancos de energía que no son de carga rápida
  KW = "KW", // Comando de autopréstamo de bancos de energía que no son de carga rápida
  FB = "FB", // Comando de préstamo específico del banco de energía (puede descargarse)
}

export enum SlotChargingStatus {
  CHARGING_OFF = 0, // Carga desactivada
  CHARGING_ON = 1, // Carga activada
  CHARGING_ERROR = 2, // Error de carga
}

export enum SlotOccupancyStatus {
  OCCUPIED = 0, // Ranura ocupada
  FREE = 1, // Ranura libre
}

export enum SlotLockStatus {
  NOT_FULLY_CLOSED = 0, // Bloqueo no completamente cerrado
  FULLY_CLOSED = 1, // Bloqueo completamente cerrado
}

export enum SlotDisableStatus {
  ENABLED = 0, // Ranura habilitada
  DISABLED = 1, // Ranura deshabilitada
  LOWEST_PRIORITY = 2, // Prioridad de alquiler más baja
  BRAND_MISMATCH = 4, // Banco de marca no compatible
}

export enum BatteryStatus {
  LOCK = 1, // Bloqueado
  LINE = 0, // Desbloqueado
}

export enum BorrowingStatus {
  BORROWING_SUCCESSFUL = 1,
  BORROWING_FAILED = 0,
  LOCK_OPENED_WAITING = 2,
  USER_TIMEOUT = 100,
  LOCK_OPENING_FAILED = 110,
}

export enum BatteryReturnStatus {
  /**
   * El banco de energía se devolvió correctamente
   */
  RETURNED_SUCCESSFULLY = 1,

  /**
   * El banco de energía no se devolvió correctamente, no hay confirmación de RS
   * (Nota: Este campo se restablece a 0 después de apagar/reiniciar, necesita reconfirmación)
   */
  NOT_RETURNED_PROPERLY = 0,

  /**
   * El banco de energía fue devuelto, pero el bloqueo no está en su posición
   * (Nota: Se enviará automáticamente un mensaje RS después de 3 minutos)
   */
  RETURNED_BUT_LOCK_NOT_IN_POSITION = 2,

  /**
   * La última expulsión falló para esta ranura, bloqueo anormal,
   * prioridad de alquiler establecida en la más baja
   */
  LAST_EJECTION_FAILED = 3,

  /**
   * Aislamiento de prefijo de marca habilitado, banco de energía no compatible
   * (compatible a partir de la versión 241009.1)
   */
  BRAND_MISMATCH_ISOLATION = 4,
}

export enum SlotStatus {
  /**
   * Ranura vacía, no hay batería insertada
   */
  EMPTY = 0,

  /**
   * Estado normal - batería descargando o en espera
   */
  NORMAL_DISCHARGING_OR_STANDBY = 1,

  /**
   * Estado normal - batería cargando
   */
  NORMAL_CHARGING = 2,

  /**
   * Estado normal - batería completamente cargada
   */
  NORMAL_FULLY_CHARGED = 3,

  /**
   * Error: Protección contra sobretensión activada
   */
  ERROR_OVERVOLTAGE_PROTECTION = 201,

  /**
   * Error: Protección de temperatura activada
   */
  ERROR_TEMPERATURE_PROTECTION = 202,

  /**
   * Error: Problema con el cable de carga/descarga
   */
  ERROR_CABLE_ISSUE = 203,
}
