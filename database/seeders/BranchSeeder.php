<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class BranchSeeder extends Seeder
{
    public function run()
    {
        $branches = [
            [
                'branch_name' => 'All Branches',
                'branch_address' => 'No.(619/621), between Merchant Rd., & Bosonpat St., Pabedan Tsp., Yangon',
                'branch_contact' => '01-242320, 250148',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Pabedan Branch',
                'branch_address' => 'No.(619/621), between Merchant Rd., & Bosonpat St., Pabedan Tsp., Yangon',
                'branch_contact' => '01-242320, 250148',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Bayintnaunt Branch',
                'branch_address' => 'No.(Nya-59/60), Corner of Yin Mar St., & Yu Za Na St., Bayintaung Tsp., Yangon',
                'branch_contact' => '01-680586, 682027',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Mandalay Branch',
                'branch_address' => '(85)Street, Between 31 and 32 Street, Aung Nan Yeik Thar Ward, Chan Aye Thar San Tsp., Mandalay',
                'branch_contact' => '02-4039113-4, 4035644, 4071809',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Monywa Branch',
                'branch_address' => 'No.(11), Zay St., Sule Kone Ward, Monywa',
                'branch_contact' => '071-22624,22520, 0947052988, 0947054043',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Theingyizay Branch',
                'branch_address' => 'No.(A6/A7), Theingyizay Block(c), Ground Floor, Between Shwedagon Pagoda Road & (25)th Street, Yangon',
                'branch_contact' => '01-256273',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Pyay Branch',
                'branch_address' => 'No.(196), Pasoedan Street, Shweku Ward, Pyay',
                'branch_contact' => '053-24985,24987,0949500565',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Hinthada Branch',
                'branch_address' => 'No.(101), Myit Kwayt Kyaung St., Yone Gyi Ward, Hinthada',
                'branch_contact' => '044-21805-6,098581577',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Kyaukpadaung Branch',
                'branch_address' => 'Corner of Myeikhtila-Yay Nan Chaung Road & Aung Thu Kha St., Aungingalar Ward, Kyaukpadaung',
                'branch_contact' => '061-50107',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Pakokku Branch',
                'branch_address' => 'No.(92), Corner of Myo Ma St., and Arzarni St., (7) Ward, Pakokku',
                'branch_contact' => '062-22174-5, 096571512',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Magway Branch',
                'branch_address' => 'No.(378-381), Thu Khi Tar St., Yan Pae Yat, Aung Yadanar Ward, Magway',
                'branch_contact' => '063-26596-97',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Myeik Branch',
                'branch_address' => 'No.95(B), Seik Nge Ward, Bogyoke St., Myeik',
                'branch_contact' => '059-41913',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Dawei Branch',
                'branch_address' => 'No.(660), Arzarni St., Myauk Ywar Ward, Dawei',
                'branch_contact' => '059-21018,22336',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Latha Branch',
                'branch_address' => 'No.(132/134), Ground Floor, Latha Road, Latha Tsp., Yangon',
                'branch_contact' => '01-252409',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Kawthaung Branch',
                'branch_address' => 'Corner of Bokyoke St., & Pagoda St., An Na War Ward, Kawthaung',
                'branch_contact' => '059-51882, 51761',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Aungban Branch',
                'branch_address' => 'No.187, Pyi Htuang Su Road, Nyaung Pin Htaung Ward, Aungban',
                'branch_contact' => '081-60501, 60503',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Ahlone Branch',
                'branch_address' => 'Building(2), Room(1-3), Thirimingalar Supaung Building, Ahlone Tsp., Yangon',
                'branch_contact' => '01-211779',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Mawlamyaing Branch',
                'branch_address' => 'No.(58), Corner of Pearl St., & Thandar St., Yadanar Pwe Yone Tan, Zay Kyo Ward, Mawlamyaing',
                'branch_contact' => '057-27311',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Kalay Branch',
                'branch_address' => 'No.(2), Bogyoke St., Nyal Myay (4), Pin Lon',
                'branch_contact' => '073-22686, 096472298,0947072289',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Head Office (Nay Pyi Taw)',
                'branch_address' => 'Block(4), Ottara Thiri Township, Naypyitaw',
                'branch_contact' => '(067)417335,417336, (067)417090,417091',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Taunggyi Branch',
                'branch_address' => 'No.(192), Yay Htwat Oo St., Kan Shae Ward, Taunggyi',
                'branch_contact' => '081-201701-02-03',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Loikaw Branch',
                'branch_address' => 'No.(25/Kha), Kanaryawaddy St., Minsu Ward, Loikaw',
                'branch_contact' => '083-23057-58',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Thiriyadanar Branch',
                'branch_address' => 'No.(h-3/h-4), Thiriyadanar wholesale market, North Okkalapa Tsp., Yangon',
                'branch_contact' => '01-9690383',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Mandalay 30th Street Branch',
                'branch_address' => 'Room No.(g-1), Shwe Myo Taw Building, Bet; 30st & 77st & 78st, Mandalay',
                'branch_contact' => '(02-40)-69639, 74279, 09-91012318',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Hpaan Branch',
                'branch_address' => 'No.(3/620), Bokyoke St., Kone Kalay Ward, Hpaan',
                'branch_contact' => '058-23391-92-93-94-95',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Gangaw Branch',
                'branch_address' => 'No.(Ma-380), Myit Shaung St., (2) Ward, Gangaw',
                'branch_contact' => '062-50734-35,50750',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Monywa-2 Branch',
                'branch_address' => 'No.(3), Pay Pin Kyaung St., Sule Kone Ward, Monywa',
                'branch_contact' => '071-26256-57-58',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Butalin Branch',
                'branch_address' => 'No.(16), Myawaddy Ward, Monywa-Yay Oo Road, Butalin',
                'branch_contact' => '071-50346-47-48',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Kamma Branch',
                'branch_address' => 'No.(333), Thayaphee Myaing St., Kamma',
                'branch_contact' => '062-60447-49, 062-50734-35-50',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Minhla Branch',
                'branch_address' => 'No.(33), Pyi Taw Thar St., Near Myoma Yat Market, Minhla',
                'branch_contact' => '065-45635, 45636, 45637',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Pathein Branch',
                'branch_address' => 'No.(1), Zay Yat Tan St., (5) Ward,Pathein',
                'branch_contact' => '042-21272, 23993-94-95',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Teedim Branch',
                'branch_address' => 'Kan Hout St., Lwe Phwar Ward, Teedim',
                'branch_contact' => '070-50459,50571,50218',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Myeikyina Branch',
                'branch_address' => 'No.(169), Shwe Taung St., Myo Thit Ward, Myitkyina',
                'branch_contact' => '074-21291, 21874',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Maubin Branch',
                'branch_address' => 'No.(35), Aung Zay Ya St., (4) Ward, Maubin',
                'branch_contact' => '045-30041-42',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Myawaddy Branch',
                'branch_address' => 'No.(126), (4) Ward, Bayintnaung Road, Myawaddy',
                'branch_contact' => '158-51433, 51434',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Myaing Branch',
                'branch_address' => 'Pakokku Road, (2) Ward, Myaing',
                'branch_contact' => '062-40702, 40703, 40704',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Shwebo Branch',
                'branch_address' => 'No.(2/330), Aung Zay Ya Street, Zay Tan Ward, Shwe Bo',
                'branch_contact' => '075-22967, 22968, 22969',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Hlaing Branch',
                'branch_address' => 'No.(19), Ground Floor and First Floor, Yangon-Insein Road, Hlaing Township, Yangon',
                'branch_contact' => '09-409088833',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Sanchaung Branch',
                'branch_address' => 'No.122(B), Bargayar Road, San/North Ward, Sanchaung Tsp., Yangon',
                'branch_contact' => '09-409088822',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Shwegontaing Branch',
                'branch_address' => 'No.125(C), Room No(2), Ground Floor, Shwegontaing Road, Bahan Tsp., Yangon',
                'branch_contact' => '09-409088855',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Tamwe Branch',
                'branch_address' => 'No.(327/329), Room No(B), Ground Floor, Kyaikkasan Road, Tamwe Tsp, Yangon',
                'branch_contact' => '09-409088844',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'North Dagon Branch',
                'branch_address' => 'No.(33/A), (34) Ward, U Wisara Road, North Dagon Tsp, Yangon',
                'branch_contact' => '09-409088866',
                'created_at' => Carbon::now(),
            ],
            [
                'branch_name' => 'Head Office 999',
                'branch_address' => 'No.(619/621), between Merchant Rd., & Bosonpat St., Pabedan Tsp., Yangon',
                'branch_contact' => '01-242320, 250148',
                'created_at' => Carbon::now(),
            ],
        ];

        DB::table('branches')->insert($branches);
    }
}
