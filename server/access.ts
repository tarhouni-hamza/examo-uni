/** Every private resource query should include its owner ID. */
export function ownsResource(resourceOwnerId: string, currentUserId: string) {
  return resourceOwnerId === currentUserId;
}
export function assertOwner(resourceOwnerId: string, currentUserId: string) {
  if (!ownsResource(resourceOwnerId, currentUserId))
    throw new Error("Resource not found");
}
