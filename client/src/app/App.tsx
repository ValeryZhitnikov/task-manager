import { RouterProvider } from 'react-router-dom';

import { QueryProvider } from './providers/query-client/query-client-provider';
import { router } from './providers/router/router';

function App() {
  return (
    <QueryProvider>
      <RouterProvider router={router} />
    </QueryProvider>
  );
}

export default App;
