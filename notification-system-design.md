# Notification System Design
# Stage 1

## Approach

The notifications are fetched from the protected Notification API using a Bearer Token.

Priority is assigned based on notification type:

- Placement = 3
- Result = 2
- Event = 1

Notifications are sorted first by priority and then by timestamp (latest first).

After sorting, only the top 10 notifications are displayed.

## Algorithm

1. Fetch notifications from API.
2. Assign priority weights.
3. Sort notifications by priority.
4. If priorities are equal, sort by timestamp.
5. Select first 10 notifications.
6. Display the notifications.

## Complexity

Sorting: O(n log n)

Selecting Top 10: O(10)

Overall Complexity: O(n log n)

## Future Optimization

For continuous incoming notifications, a Min Heap of size 10 can be maintained to efficiently track the top notifications without sorting the entire dataset every time.