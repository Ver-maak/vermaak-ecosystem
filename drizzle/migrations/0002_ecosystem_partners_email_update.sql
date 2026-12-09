update public.site_settings set value='info@vermaak.africa' where key='contact_email';
update public.ventures set show_in_ecosystem=false where slug in ('vermaak-events','creator-house','vermaak-galleries');
update public.ventures set short_description='A multi-sectoral consulting practice helping organisations across sectors solve complex challenges through strategy, technology, data, research, project management and organisational development.' where slug='vermaak-consults';
insert into public.ventures (slug,name,status,show_in_ecosystem,display_order,short_description,categories,featured)
values ('vermaak-creative','Vermaak Creative','active',true,3,'The creative arm of Vermaak, supporting creators, events, production, galleries and cultural expression across Africa''s creative economy.',array['Creative','Events','Production'],true),
('vermaak-digital','Vermaak Digital','active',true,4,'The digital arm of Vermaak, building owned platforms, products and tools such as EventSuite for Africa''s digital economy.',array['Digital products','Platforms','Technology'],true)
on conflict (slug) do nothing;
update public.ventures set display_order=1 where slug='vermaak-academy';
update public.ventures set display_order=2 where slug='vermaak-consults';
delete from public.partners where name like '%(placeholder)%';
insert into public.partners (name,logo_url,website_url,category,display_order) values
('Nemani Microcredit','/partners/nemani-microcredit.jpg','https://www.instagram.com/nemanimicrocredit/','Finance',1),
('Zimba Women','/partners/zimba-women.png','https://www.zimbawomen.org','Community organisations',2),
('CBS Kyadondo PEWOSA','/partners/cbs-kyadondo-pewosa.png','http://pewosa.nwtdemos.com/management','Community organisations',3),
('NREP (National Renewable Energy Platform)',null,null,'Energy',4);