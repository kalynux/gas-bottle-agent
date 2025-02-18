import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { RefreshCw, PlusCircle, AlertCircle } from 'lucide-react';

interface EmptyStateCardProps {
    // onAction: () => void;
    children: React.ReactNode;
}

export function NoBottlesFoundCard({ children }: EmptyStateCardProps) {
    return (
        <Card className="w-full max-w-md mx-auto">
            <CardHeader>
                <CardTitle className="text-center">No Bottles Found</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
                <AlertCircle className="mx-auto h-12 w-12 text-yellow-500 mb-4" />
                <p className="text-muted-foreground">
                    You haven't added any gas bottles yet. Start by adding your first bottle!
                </p>
            </CardContent>
            <CardFooter className="flex justify-center">{children}</CardFooter>
        </Card>
    );
}

export function NoGasStoresFoundCard({ children }: EmptyStateCardProps) {
    return (
        <Card className="w-full max-w-md mx-auto">
            <CardHeader>
                <CardTitle className="text-center">No Gas Stores Found</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
                <AlertCircle className="mx-auto h-12 w-12 text-yellow-500 mb-4" />
                <p className="text-muted-foreground">
                    We couldn't find any gas stores. This might be due to a temporary issue.
                </p>
            </CardContent>
            <CardFooter className="flex justify-center">
                {children}
            </CardFooter>
        </Card>
    );
}

// interface EmptyStateCardsProps {
//     cardType: 'no-bottle' | 'no-gas-store';
// }

// export default function EmptyStateCards({ cardType }: EmptyStateCardsProps) {
//     const handleAddBottle = () => {
//         console.log('Add new bottle action triggered');
//         // Implement your logic to open the add bottle form or navigate to the add bottle page
//     };

//     const handleRefresh = () => {
//         console.log('Refresh action triggered');
//         window.location.reload();
//     };

//     if (cardType === 'no-bottle') {
//         return <NoBottlesFoundCard onAction={handleAddBottle} children />;
//     } else if (cardType === 'no-gas-store') {
//         return <NoGasStoresFoundCard onAction={handleRefresh} children />;
//     }
// }
