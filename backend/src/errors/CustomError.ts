export class CustomError extends Error {
  statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);

    this.statusCode = statusCode;
    this.name = 'CustomError';

    Object.setPrototypeOf(this, new.target.prototype);
  }
}

// Error — стандартная ошибка JavaScript.
// CustomError — наш собственный класс, который расширяет Error.
// instanceof CustomError проверяет, относится ли ошибка к нашему классу.
// Только после этой проверки TypeScript разрешает обращаться к err.statusCode



// export class CustomError extends Error {
//   constructor( message: string, public readonly statusCode: number = 500 ) {
//     super(message);
//     this.name = this.constructor.name;   // забираем имя ошибки у класса error
//   }
// }

// public readonly statusCode: number = 500 - сделали новое свойство statusCod
