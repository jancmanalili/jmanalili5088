import cartQueries from "./mongodb/queries/cart";

export const addItems = (dependencies: any) => async (items: any) => {
    const { mongoDbClient } = dependencies; // All infrastructure dependencies can be destructured from this
    const mongoDbCart = mongoDbClient.Cart;


    // Add events to the database
    const addedEventsToDb = await cartQueries.addItemsToCart(mongoDbCart, items);
    // Count number of events added
    const numberOfEventsAdded = addedEventsToDb.items.length;

    const result = {
        itemsAddedToCart: numberOfEventsAdded,
    }

    return result;
}