import * as runtime from "@prisma/client/runtime/index-browser";
export const Decimal = runtime.Decimal;
export const NullTypes = {
    DbNull: runtime.NullTypes.DbNull,
    JsonNull: runtime.NullTypes.JsonNull,
    AnyNull: runtime.NullTypes.AnyNull,
};
export const DbNull = runtime.DbNull;
export const JsonNull = runtime.JsonNull;
export const AnyNull = runtime.AnyNull;
export const ModelName = {
    User: 'User',
    Product: 'Product',
    ProductImage: 'ProductImage',
    Review: 'Review',
    Cart: 'Cart',
    CartItem: 'CartItem',
    Subscriber: 'Subscriber'
};
export const TransactionIsolationLevel = runtime.makeStrictEnum({
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
});
export const UserScalarFieldEnum = {
    id: 'id',
    email: 'email',
    hash: 'hash',
    firstName: 'firstName',
    lastName: 'lastName',
    role: 'role',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const ProductScalarFieldEnum = {
    id: 'id',
    slug: 'slug',
    name: 'name',
    description: 'description',
    priceCents: 'priceCents',
    comparePriceCents: 'comparePriceCents',
    stock: 'stock',
    rating: 'rating',
    reviewCount: 'reviewCount',
    createdAt: 'createdAt'
};
export const ProductImageScalarFieldEnum = {
    id: 'id',
    url: 'url',
    publicId: 'publicId',
    position: 'position',
    productId: 'productId'
};
export const ReviewScalarFieldEnum = {
    id: 'id',
    name: 'name',
    rating: 'rating',
    comment: 'comment',
    createdAt: 'createdAt',
    productId: 'productId'
};
export const CartScalarFieldEnum = {
    id: 'id',
    updatedAt: 'updatedAt'
};
export const CartItemScalarFieldEnum = {
    id: 'id',
    quantity: 'quantity',
    cartId: 'cartId',
    productId: 'productId'
};
export const SubscriberScalarFieldEnum = {
    id: 'id',
    email: 'email',
    createdAt: 'createdAt'
};
export const SortOrder = {
    asc: 'asc',
    desc: 'desc'
};
export const QueryMode = {
    default: 'default',
    insensitive: 'insensitive'
};
export const NullsOrder = {
    first: 'first',
    last: 'last'
};
//# sourceMappingURL=prismaNamespaceBrowser.js.map