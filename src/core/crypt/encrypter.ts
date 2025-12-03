import bcrypt from 'bcryptjs'

export class Encrypter {
  static async hash(plaintext: string) {
    const hash = await bcrypt.hash(plaintext, 8)

    return hash
  }

  static async compare(plainText: string, hash: string) {
    return await bcrypt.compare(plainText, hash)
  }
}
