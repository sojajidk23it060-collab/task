# Task Assignment Feature - Firestore Security Rules

## Important: Update Your Firestore Security Rules

The Task Assignment feature requires updated Firestore security rules to allow faculty and class representatives to create and update task assignments.

### How to Update Security Rules:

1. Open your Firebase Console
2. Navigate to **Firestore Database** > **Rules**
3. Add the following rules to your existing ruleset:

```javascript
// Task Assignments Collection
// Faculty creates task assignments for their department/year
// Class Representatives update task completion status

match /colleges/{collegeId}/departments/{deptId}/years/{yearId}/taskAssignments/{taskId} {
  
  // Read: Authenticated users (Faculty and CR) can read tasks for their department
  allow read: if isAuthenticated();
  
  // Create: Only faculty can create task assignments
  allow create: if isAuthenticated() && 
                   isFaculty(request.auth.uid) &&
                   request.resource.data.createdBy == request.auth.uid;
  
  // Update: Faculty can update their own tasks, CR can update student completion status
  allow update: if isAuthenticated() && (
                   // Faculty can edit task title and details
                   (isFaculty(request.auth.uid) && resource.data.createdBy == request.auth.uid) ||
                   // CR can only update the students array (completion status)
                   (isActiveRep(request.auth.uid) && 
                    request.resource.data.diff(resource.data).affectedKeys().hasOnly(['students']))
                 );
  
  // Delete: Only faculty who created the task can delete it
  allow delete: if isAuthenticated() && 
                   isFaculty(request.auth.uid) &&
                   resource.data.createdBy == request.auth.uid;
}
```

4. Click **Publish** to save the rules

### Important Notes:

- These rules have been added to your `firestore_security_rules.txt` file
- Copy the entire content of `firestore_security_rules.txt` to your Firebase Console
- Make sure to keep all existing rules intact when adding these new rules
- The rules use helper functions `isAuthenticated()`, `isFaculty()`, and `isActiveRep()` which should already be defined in your ruleset

### Rule Explanation:

- **Read Access**: Any authenticated user can read task assignments
- **Create Access**: Only faculty members can create new task assignments
- **Update Access**:
  - Faculty can edit any field in their own tasks
  - Class Representatives can only update the `students` array (to mark completion)
- **Delete Access**: Only the faculty member who created a task can delete it

### Firestore Data Structure:

```
colleges/{collegeId}/
  departments/{departmentId}/
    years/{yearId}/
      taskAssignments/{taskId}
        - title: string
        - createdBy: string (faculty UID)
        - createdAt: timestamp
        - year: number
        - academicYear: number
        - students: array
          - studentId: string
          - rollNumber: string
          - name: string
          - email: string
          - completed: boolean
```

### Testing Security Rules:

After updating your rules, test them in the Firebase Console:
1. Go to **Firestore Database** > **Rules** > **Rules Playground**
2. Test different scenarios:
   - Faculty creating a task
   - CR updating student completion
   - Unauthorized access attempts
