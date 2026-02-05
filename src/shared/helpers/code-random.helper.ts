export class CodeHelper {
  static generateCode(size: number) {
    const characters = "1234567890";

    let code = "";

    for (let i = 0; i < size; i++) {
      const randomIndex = Math.floor(Math.random() * characters.length);

      code += characters[randomIndex];
    }

    return code;
  }
}
