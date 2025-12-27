'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser, useFirestore, useMemoFirebase } from '@/firebase';
import { collectionGroup, query } from 'firebase/firestore';
import { useCollection } from '@/firebase/firestore/use-collection';
import { Logo } from '@/components/icons/Logo';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/firebase';
import { signOut } from 'firebase/auth';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export default function AdminDashboard() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const firestore = useFirestore();
  const auth = useAuth();

  const repairRequestsQuery = useMemoFirebase(
    () => query(collectionGroup(firestore, 'repairRequests')),
    [firestore]
  );
  const { data: repairRequests, isLoading: isLoadingRequests } =
    useCollection(repairRequestsQuery);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.replace('/admin/login');
    }
  }, [user, isUserLoading, router]);

  const handleSignOut = async () => {
    await signOut(auth);
    router.push('/admin/login');
  };

  if (isUserLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Logo />
            <Button variant="outline" onClick={handleSignOut}>
              Sign Out
            </Button>
          </div>
        </div>
      </header>
      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <Card>
          <CardHeader>
            <CardTitle>Service Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Device</TableHead>
                  <TableHead>Problem</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoadingRequests && (
                  <>
                    {[...Array(5)].map((_, i) => (
                      <TableRow key={i}>
                        <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                        <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                        <TableCell><Skeleton className="h-5 w-40" /></TableCell>
                        <TableCell><Skeleton className="h-5 w-48" /></TableCell>
                        <TableCell><Skeleton className="h-6 w-20 rounded-full" /></TableCell>
                      </TableRow>
                    ))}
                  </>
                )}
                {!isLoadingRequests && repairRequests && repairRequests.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center h-24">
                      No repair requests found.
                    </TableCell>
                  </TableRow>
                )}
                {repairRequests?.map((request) => (
                  <TableRow key={request.id}>
                    <TableCell>
                      {new Date(request.requestDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <div>{request.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {request.phoneNumber}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {request.place}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>{brands.find(b => b.id === request.brand)?.name || request.brand}</div>
                      <div className="text-sm text-muted-foreground">
                        {models.find(m => m.id === request.model)?.name || request.model}
                      </div>
                    </TableCell>
                    <TableCell className="max-w-xs truncate">{request.problemDescription}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          request.status === 'completed'
                            ? 'default'
                            : request.status === 'in progress'
                            ? 'secondary'
                            : 'outline'
                        }
                      >
                        {request.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

// Need to import these from mobile-data, but since this is a server component, just redefining them here to avoid client component imports
const brands: {id: string, name: string}[] = [
  { id: 'apple', name: 'Apple' },
  { id: 'samsung', name: 'Samsung' },
  { id: 'google', name: 'Google' },
  { id: 'oneplus', name: 'OnePlus' },
  { id: 'xiaomi', name: 'Xiaomi' },
  { id: 'oppo', name: 'Oppo' },
  { id: 'vivo', name: 'Vivo' },
  { id: 'huawei', name: 'Huawei' },
  { id: 'motorola', name: 'Motorola' },
  { id: 'nokia', name: 'Nokia' },
  { id: 'sony', name: 'Sony' },
  { id: 'lg', name: 'LG' },
  { id: 'asus', name: 'Asus' },
  { id: 'realme', name: 'Realme' },
];

const models: {id: string, name: string, brandId: string}[] = [
  // Apple
  { id: 'iphone-15-pro-max', name: 'iPhone 15 Pro Max', brandId: 'apple' },
  { id: 'iphone-15-pro', name: 'iPhone 15 Pro', brandId: 'apple' },
  { id: 'iphone-15-plus', name: 'iPhone 15 Plus', brandId: 'apple' },
  { id: 'iphone-15', name: 'iPhone 15', brandId: 'apple' },
  { id: 'iphone-14-pro-max', name: 'iPhone 14 Pro Max', brandId: 'apple' },
  { id: 'iphone-14-pro', name: 'iPhone 14 Pro', brandId: 'apple' },
  { id: 'iphone-14-plus', name: 'iPhone 14 Plus', brandId: 'apple' },
  { id: 'iphone-14', name: 'iPhone 14', brandId: 'apple' },
  { id: 'iphone-13-pro-max', name: 'iPhone 13 Pro Max', brandId: 'apple' },
  { id: 'iphone-13-pro', name: 'iPhone 13 Pro', brandId: 'apple' },
  { id: 'iphone-13', name: 'iPhone 13', brandId: 'apple' },
  { id: 'iphone-13-mini', name: 'iPhone 13 mini', brandId: 'apple' },
  { id: 'iphone-se-3', name: 'iPhone SE (3rd gen)', brandId: 'apple' },
  { id: 'iphone-12-pro-max', name: 'iPhone 12 Pro Max', brandId: 'apple' },
  { id: 'iphone-12-pro', name: 'iPhone 12 Pro', brandId: 'apple' },
  { id: 'iphone-12', name: 'iPhone 12', brandId: 'apple' },
  { id: 'iphone-12-mini', name: 'iPhone 12 mini', brandId: 'apple' },

  // Samsung
  { id: 'galaxy-s24-ultra', name: 'Galaxy S24 Ultra', brandId: 'samsung' },
  { id: 'galaxy-s24-plus', name: 'Galaxy S24+', brandId: 'samsung' },
  { id: 'galaxy-s24', name: 'Galaxy S24', brandId: 'samsung' },
  { id: 'galaxy-s23-ultra', name: 'Galaxy S23 Ultra', brandId: 'samsung' },
  { id: 'galaxy-s23-plus', name: 'Galaxy S23+', brandId: 'samsung' },
  { id: 'galaxy-s23', name: 'Galaxy S23', brandId: 'samsung' },
  { id: 'galaxy-s23-fe', name: 'Galaxy S23 FE', brandId: 'samsung' },
  { id: 'galaxy-z-fold-5', name: 'Galaxy Z Fold 5', brandId: 'samsung' },
  { id: 'galaxy-z-flip-5', name: 'Galaxy Z Flip 5', brandId: 'samsung' },
  { id: 'galaxy-a55', name: 'Galaxy A55', brandId: 'samsung' },
  { id: 'galaxy-a35', name: 'Galaxy A35', brandId: 'samsung' },
  
  // Google
  { id: 'pixel-8-pro', name: 'Pixel 8 Pro', brandId: 'google' },
  { id: 'pixel-8', name: 'Pixel 8', brandId: 'google' },
  { id: 'pixel-8a', name: 'Pixel 8a', brandId: 'google' },
  { id: 'pixel-fold', name: 'Pixel Fold', brandId: 'google' },
  { id: 'pixel-7-pro', name: 'Pixel 7 Pro', brandId: 'google' },
  { id: 'pixel-7', name: 'Pixel 7', brandId: 'google' },
  { id: 'pixel-7a', name: 'Pixel 7a', brandId: 'google' },

  // OnePlus
  { id: 'oneplus-12', name: 'OnePlus 12', brandId: 'oneplus' },
  { id: 'oneplus-12r', name: 'OnePlus 12R', brandId: 'oneplus' },
  { id: 'oneplus-open', name: 'OnePlus Open', brandId: 'oneplus' },
  { id: 'oneplus-11', name: 'OnePlus 11', brandId: 'oneplus' },
  { id: 'oneplus-nord-4', name: 'OnePlus Nord 4', brandId: 'oneplus' },

  // Xiaomi
  { id: 'xiaomi-14-ultra', name: 'Xiaomi 14 Ultra', brandId: 'xiaomi' },
  { id: 'xiaomi-14-pro', name: 'Xiaomi 14 Pro', brandId: 'xiaomi' },
  { id: 'xiaomi-14', name: 'Xiaomi 14', brandId: 'xiaomi' },
  { id: 'redmi-note-13-pro-plus', name: 'Redmi Note 13 Pro+', brandId: 'xiaomi' },
  { id: 'redmi-note-13-pro', name: 'Redmi Note 13 Pro', brandId: 'xiaomi' },
  { id: 'poco-f6-pro', name: 'Poco F6 Pro', brandId: 'xiaomi' },

  // Oppo
  { id: 'oppo-find-x7-ultra', name: 'Oppo Find X7 Ultra', brandId: 'oppo' },
  { id: 'oppo-find-n3', name: 'Oppo Find N3', brandId: 'oppo' },
  { id: 'oppo-reno-12-pro', name: 'Oppo Reno 12 Pro', brandId: 'oppo' },
  { id: 'oppo-reno-11-pro', name: 'Oppo Reno 11 Pro', brandId: 'oppo' },
  
  // Vivo
  { id: 'vivo-x100-pro', name: 'Vivo X100 Pro', brandId: 'vivo' },
  { id: 'vivo-x-fold-3-pro', name: 'Vivo X Fold3 Pro', brandId: 'vivo' },
  { id: 'vivo-v30-pro', name: 'Vivo V30 Pro', brandId: 'vivo' },
  { id: 'iqoo-12', name: 'iQOO 12', brandId: 'vivo' },

  // Huawei
  { id: 'huawei-pura-70-ultra', name: 'Huawei Pura 70 Ultra', brandId: 'huawei' },
  { id: 'huawei-mate-60-pro-plus', name: 'Huawei Mate 60 Pro+', brandId: 'huawei' },
  { id: 'huawei-mate-x5', name: 'Huawei Mate X5', brandId: 'huawei' },
  { id: 'huawei-nova-12-ultra', name: 'Huawei Nova 12 Ultra', brandId: 'huawei' },

  // Motorola
  { id: 'motorola-razr-plus-2024', name: 'Motorola Razr+ (2024)', brandId: 'motorola' },
  { id: 'motorola-edge-50-ultra', name: 'Motorola Edge 50 Ultra', brandId: 'motorola' },
  { id: 'motorola-edge-50-pro', name: 'Motorola Edge 50 Pro', brandId: 'motorola' },
  { id: 'moto-g-power-2024', name: 'Moto G Power (2024)', brandId: 'motorola' },

  // Nokia
  { id: 'hmd-pulse-pro', name: 'HMD Pulse Pro', brandId: 'nokia' },
  { id: 'nokia-xr21', name: 'Nokia XR21', brandId: 'nokia' },
  { id: 'nokia-g42', name: 'Nokia G42', brandId: 'nokia' },

  // Sony
  { id: 'sony-xperia-1-vi', name: 'Sony Xperia 1 VI', brandId: 'sony' },
  { id: 'sony-xperia-5-v', name: 'Sony Xperia 5 V', brandId: 'sony' },
  { id: 'sony-xperia-10-vi', name: 'Sony Xperia 10 VI', brandId: 'sony' },

  // LG
  { id: 'lg-wing', name: 'LG Wing', brandId: 'lg' },
  { id: 'lg-velvet-5g', name: 'LG Velvet 5G', brandId: 'lg' },
  { id: 'lg-v60-thinq', name: 'LG V60 ThinQ 5G', brandId: 'lg' },

  // Asus
  { id: 'asus-zenfone-11-ultra', name: 'Asus Zenfone 11 Ultra', brandId: 'asus' },
  { id: 'asus-rog-phone-8-pro', name: 'Asus ROG Phone 8 Pro', brandId: 'asus' },

  // Realme
  { id: 'realme-gt-6', name: 'Realme GT 6', brandId: 'realme' },
  { id: 'realme-12-pro-plus', name: 'Realme 12 Pro+', brandId: 'realme' },
];

import { Loader2 } from 'lucide-react';
