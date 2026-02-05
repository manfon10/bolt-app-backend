export class RegisterEntity {
  constructor(public id: number, public names: string, public surnames: string, public email: string) {}

  static fromObject(object: { [key: string]: any }): RegisterEntity {
    const { id, names, surnames, email } = object;

    return new RegisterEntity(id, names, surnames, email);
  }
}
