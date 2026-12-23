class Utils {
    public static formatPrice = (price: number | string) => `${Number(price).toFixed(2)}€`;
}

export default Utils;